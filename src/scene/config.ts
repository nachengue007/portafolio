/**
 * Parámetros de la escena Memory Card.
 * Todo lo ajustable vive acá: cantidad de cubos, colores, cámara, ritmo de aparición.
 */
export const COLORS = {
  background: "#101114",
  cube: "#777C86",
  accent: "#8a1c22",
  ambient: "#9aa6bf",
  key: "#e4eaf8",
  rim: "#4d6a9c",
} as const;

export interface Quality {
  /** Tope de cubos que se alcanza al final del scroll. */
  maxCubes: number;
  dpr: [number, number];
  shadows: boolean;
  shadowMapSize: number;
}

export const QUALITY: Record<"high" | "medium" | "low", Quality> = {
  high: { maxCubes: 84, dpr: [1, 1.75], shadows: true, shadowMapSize: 2048 },
  medium: { maxCubes: 60, dpr: [1, 1.5], shadows: false, shadowMapSize: 1024 },
  low: { maxCubes: 34, dpr: [1, 1.25], shadows: false, shadowMapSize: 512 },
};

export const SCENE = {
  /** Cubos que existen antes de empezar a scrollear (los de la introducción). */
  startCubes: 7,
  /** Segundos de pantalla oscura antes del primer cubo. */
  introDelay: 0.55,
  /** Segundos entre cubo y cubo durante la introducción. */
  introStep: 0.32,
  /** Mínimo de segundos entre apariciones (evita que un salto de scroll los muestre todos juntos). */
  spawnCooldown: 0.07,
  /** Proporción de cubos con el acento rojo. */
  accentRatio: 0.07,
  seed: 20260,
  cameraFov: 45,
  cameraZ: 16,
  /** Cuánto se acerca la cámara a lo largo de todo el scroll. */
  cameraDolly: 5,
  zNear: 3,
  zFar: -62,
} as const;
