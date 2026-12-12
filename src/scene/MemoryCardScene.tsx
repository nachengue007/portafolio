import { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";

import { usePageVisible } from "../hooks/usePageVisible";
import { CameraRig } from "./CameraRig";
import { COLORS, SCENE } from "./config";
import { CubeField } from "./CubeField";
import { FallbackCubes } from "./FallbackCubes";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { SceneLights } from "./SceneLights";
import { subscribeScroll } from "./scrollStore";
import { hasWebGL, pickQuality } from "./webgl";

/** Con reduced-motion el canvas no anima: solo se redibuja cuando cambia el scroll. */
function DemandInvalidator() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => subscribeScroll(invalidate), [invalidate]);
  return null;
}

/** Si el equipo no sostiene los fps, baja primero la resolución y después las sombras. */
function AdaptiveQuality({ onDegrade }: { onDegrade: (level: number) => void }) {
  const acc = useMemo(() => ({ ema: 1 / 60, time: 0, level: 0 }), []);

  useFrame((_, delta) => {
    if (delta > 0.25) return; // saltos por cambio de pestaña, no cuentan
    acc.ema = acc.ema * 0.95 + delta * 0.05;
    acc.time += delta;
    if (acc.time > 3.5 && acc.ema > 1 / 36 && acc.level < 2) {
      acc.level++;
      acc.time = 0;
      onDegrade(acc.level);
    }
  });

  return null;
}

/**
 * Escena persistente: se monta una sola vez y nunca se desmonta al navegar.
 * Vive como fondo fijo; el contenido se desplaza por encima.
 */
export default function MemoryCardScene() {
  const reduced = useReducedMotion() ?? false;
  const visible = usePageVisible();
  const quality = useMemo(pickQuality, []);
  const webgl = useMemo(hasWebGL, []);
  const [degrade, setDegrade] = useState(0);

  if (!webgl) return <FallbackCubes />;

  const shadows = quality.shadows && degrade < 2;

  return (
    <SceneErrorBoundary fallback={<FallbackCubes />}>
      <div className="scene-root" aria-hidden>
        <Canvas
          flat
          shadows={shadows ? "soft" : false}
          dpr={degrade >= 1 ? 1 : quality.dpr}
          frameloop={reduced ? "demand" : visible ? "always" : "never"}
          camera={{ fov: SCENE.cameraFov, near: 0.1, far: 220, position: [0, 1, SCENE.cameraZ] }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        >
          <color attach="background" args={[COLORS.background]} />
          <fog attach="fog" args={[COLORS.background, 30, 105]} />

          <SceneLights shadows={shadows} shadowMapSize={quality.shadowMapSize} />
          <CubeField maxCubes={quality.maxCubes} shadows={shadows} reduced={reduced} />
          <CameraRig reduced={reduced} />

          {reduced ? <DemandInvalidator /> : <AdaptiveQuality onDegrade={setDegrade} />}
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
