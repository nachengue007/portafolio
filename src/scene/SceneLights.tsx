import { useLayoutEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import type { DirectionalLight } from "three";

import { COLORS } from "./config";

interface Props {
  shadows: boolean;
  shadowMapSize: number;
}

export function SceneLights({ shadows, shadowMapSize }: Props) {
  const key = useRef<DirectionalLight>(null);
  const scene = useThree((s) => s.scene);

  // La luz principal apunta al centro del volumen de cubos, no al origen.
  useLayoutEffect(() => {
    const light = key.current;
    if (!light) return;
    light.target.position.set(0, 0, -30);
    scene.add(light.target);
    return () => {
      scene.remove(light.target);
    };
  }, [scene]);

  return (
    <>
      <ambientLight color={COLORS.ambient} intensity={1.7} />
      <directionalLight
        ref={key}
        position={[16, 26, 8]}
        color={COLORS.key}
        intensity={3.5}
        castShadow={shadows}
        shadow-mapSize={[shadowMapSize, shadowMapSize]}
        shadow-camera-left={-52}
        shadow-camera-right={52}
        shadow-camera-top={52}
        shadow-camera-bottom={-52}
        shadow-camera-near={1}
        shadow-camera-far={115}
        shadow-bias={-0.0004}
        shadow-normalBias={0.05}
        shadow-radius={5}
      />
      {/* Relleno frío desde la izquierda: aporta el tono azulado sutil. */}
      <directionalLight position={[-20, 4, 6]} color={COLORS.rim} intensity={1.9} />
    </>
  );
}
