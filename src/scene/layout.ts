import { SCENE } from "./config";

/** Datos fijos de cada cubo. La posición está en coordenadas de pantalla (nx, ny ∈ [-1, 1]) + profundidad. */
export interface CubeSpec {
  nx: number;
  ny: number;
  z: number;
  size: number;
  /** Quaternion inicial (x, y, z, w) para que ninguno quede alineado a los ejes. */
  q0: [number, number, number, number];
  axis: [number, number, number];
  spin: number;
  phase: number;
  floatAmp: number;
  floatSpeed: number;
  /** 0 = desde la profundidad, 1 = desde la izquierda, 2 = desde la derecha. */
  entry: 0 | 1 | 2;
  duration: number;
  shade: number;
  accent: boolean;
}

/** PRNG determinista: el mismo seed da siempre la misma escena. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomUnitQuaternion(rnd: () => number): [number, number, number, number] {
  // Muestreo uniforme de rotaciones (Shoemake).
  const u1 = rnd();
  const u2 = rnd() * Math.PI * 2;
  const u3 = rnd() * Math.PI * 2;
  const a = Math.sqrt(1 - u1);
  const b = Math.sqrt(u1);
  return [a * Math.sin(u2), a * Math.cos(u2), b * Math.sin(u3), b * Math.cos(u3)];
}

/**
 * Genera `count` cubos con "best candidate sampling" (Mitchell):
 * cada cubo nuevo se coloca lo más lejos posible de los anteriores.
 * Así, sin importar cuántos hayan aparecido, la escena siempre se ve repartida
 * y sin patrones repetitivos, y el orden de aparición es el orden del array.
 */
export function generateLayout(count: number): CubeSpec[] {
  const rnd = mulberry32(SCENE.seed);
  const depthRange = SCENE.zNear - SCENE.zFar;
  const placed: CubeSpec[] = [];

  const dist = (a: { nx: number; ny: number; z: number }, b: { nx: number; ny: number; z: number }) => {
    const dx = a.nx - b.nx;
    const dy = (a.ny - b.ny) * 0.8;
    const dz = ((a.z - b.z) / depthRange) * 1.6;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  };

  for (let i = 0; i < count; i++) {
    let best = { nx: 0, ny: 0, z: 0 };
    let bestScore = -1;

    for (let k = 0; k < 28; k++) {
      // Más cubos lejos que cerca: da sensación de espacio profundo.
      const depth01 = Math.pow(rnd(), 1.25);
      const z = SCENE.zNear - depth01 * depthRange;
      const c = { nx: rnd() * 2.1 - 1.05, ny: rnd() * 2.1 - 1.05, z };

      let score = placed.length ? Infinity : 1;
      for (const p of placed) score = Math.min(score, dist(c, p));

      // Los cubos cercanos se ven enormes: se evita que tapen la columna central de lectura.
      const near = z > -16;
      if (near && Math.abs(c.nx) < 0.42) score *= 0.2;

      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }

    const distFactor = Math.pow((SCENE.cameraZ - best.z) / SCENE.cameraZ, 0.78);
    const size = (0.5 + Math.pow(rnd(), 2.1) * 2.1) * distFactor;

    const axis: [number, number, number] = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5];
    const len = Math.hypot(...axis) || 1;

    placed.push({
      ...best,
      size,
      q0: randomUnitQuaternion(rnd),
      axis: [axis[0] / len, axis[1] / len, axis[2] / len],
      spin: (0.04 + rnd() * 0.16) * (rnd() < 0.5 ? -1 : 1),
      phase: rnd() * Math.PI * 2,
      floatAmp: 0.12 + rnd() * 0.3,
      floatSpeed: 0.18 + rnd() * 0.3,
      entry: (i % 5 === 0 ? 0 : rnd() < 0.5 ? 1 : 2) as 0 | 1 | 2,
      duration: 1.3 + rnd() * 1.2,
      shade: 0.86 + rnd() * 0.26,
      accent: rnd() < SCENE.accentRatio,
    });
  }

  return placed;
}
