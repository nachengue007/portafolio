import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { COLORS, SCENE } from "./config";
import { generateLayout } from "./layout";
import { scrollStore } from "./scrollStore";

// Objetos temporales reutilizados: cero asignaciones dentro del loop de render.
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _qs = new THREE.Quaternion();
const _col = new THREE.Color();

const REF_HALF_H = Math.tan(THREE.MathUtils.degToRad(SCENE.cameraFov / 2));
const easeOutQuart = (x: number) => 1 - Math.pow(1 - x, 4);

interface Props {
  maxCubes: number;
  shadows: boolean;
  reduced: boolean;
}

/**
 * Todos los cubos son UNA sola malla instanciada (un draw call).
 * - La cantidad visible (`mesh.count`) sube con el scroll y nunca baja.
 * - Cada cubo, una vez revelado, conserva su lugar aunque el usuario suba.
 * - No se crean ni destruyen objetos mientras se navega.
 */
export function CubeField({ maxCubes, shadows, reduced }: Props) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const specs = useMemo(() => generateLayout(maxCubes), [maxCubes]);

  const runtime = useRef({
    revealed: 0,
    smooth: scrollStore.progress,
    lastSpawn: -10,
    spawnedAt: new Float32Array(maxCubes),
  });

  // Estado inicial: ninguna instancia visible y colores asignados una sola vez.
  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;

    const base = new THREE.Color(COLORS.cube);
    const accent = new THREE.Color(COLORS.accent);

    _m.makeScale(0, 0, 0);
    specs.forEach((c, i) => {
      m.setMatrixAt(i, _m);
      if (c.accent) {
        _col.setRGB(accent.r / base.r, accent.g / base.g, accent.b / base.b).multiplyScalar(c.shade);
      } else {
        _col.setScalar(c.shade);
      }
      m.setColorAt(i, _col);
    });
    m.count = 0;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [specs]);

  // Al activar/desactivar sombras hay que recompilar el material.
  useEffect(() => {
    if (material.current) material.current.needsUpdate = true;
  }, [shadows]);

  useFrame((state, delta) => {
    const m = mesh.current;
    if (!m) return;

    const rt = runtime.current;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const aspect = state.size.width / state.size.height;
    const sizeScale = THREE.MathUtils.clamp(aspect / 1.5, 0.55, 1);

    // --- Cuántos cubos corresponden al progreso real del scroll -------------
    rt.smooth = reduced
      ? scrollStore.progress
      : THREE.MathUtils.damp(rt.smooth, scrollStore.progress, 3, dt);

    const intro = reduced
      ? SCENE.startCubes
      : THREE.MathUtils.clamp(
          Math.floor((t - SCENE.introDelay) / SCENE.introStep) + 1,
          0,
          SCENE.startCubes,
        );
    const fromScroll = Math.round((maxCubes - SCENE.startCubes) * rt.smooth);
    const target = Math.min(maxCubes, intro + fromScroll);

    // --- Revelado escalonado: nunca todos de golpe, nunca se retrocede --------
    if (reduced) {
      while (rt.revealed < target) {
        rt.spawnedAt[rt.revealed] = t - 100;
        rt.revealed++;
      }
    } else if (rt.revealed < target && t - rt.lastSpawn >= SCENE.spawnCooldown) {
      rt.spawnedAt[rt.revealed] = t;
      rt.revealed++;
      rt.lastSpawn = t;
    }

    m.count = rt.revealed;
    if (rt.revealed === 0) return;

    // --- Posición, rotación y escala de los cubos ya revelados ----------------
    for (let i = 0; i < rt.revealed; i++) {
      const c = specs[i];
      const a = reduced ? 1 : THREE.MathUtils.clamp((t - rt.spawnedAt[i]) / c.duration, 0, 1);
      const e = easeOutQuart(a);
      const inv = 1 - e;

      const dist = SCENE.cameraZ - c.z;
      const halfH = REF_HALF_H * dist;
      const halfW = halfH * aspect;

      let x = c.nx * halfW;
      let y = c.ny * halfH;
      let z = c.z;

      if (!reduced) {
        const f = t * c.floatSpeed;
        x += Math.sin(f + c.phase) * c.floatAmp;
        y += Math.cos(f * 0.8 + c.phase * 1.3) * c.floatAmp;
        z += Math.sin(f * 0.6 + c.phase * 0.7) * c.floatAmp * 0.8;
      }

      // Entrada: desde la profundidad o desde uno de los laterales.
      if (c.entry === 0) {
        z -= inv * 38;
      } else {
        x += (c.entry === 1 ? -1 : 1) * inv * (halfW * 1.5 + 6);
        y -= inv * 1.5;
      }

      const angle = reduced ? 0 : c.phase + t * c.spin + inv * inv * 2.4 * Math.sign(c.spin);
      _axis.set(c.axis[0], c.axis[1], c.axis[2]);
      _qs.setFromAxisAngle(_axis, angle);
      _q.set(c.q0[0], c.q0[1], c.q0[2], c.q0[3]).premultiply(_qs);

      _m.compose(_p.set(x, y, z), _q, _s.setScalar(c.size * sizeScale * e));
      m.setMatrixAt(i, _m);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={mesh}
      args={[undefined, undefined, maxCubes]}
      castShadow={shadows}
      receiveShadow={shadows}
      frustumCulled={false}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial ref={material} color={COLORS.cube} roughness={0.62} metalness={0.06} />
    </instancedMesh>
  );
}
