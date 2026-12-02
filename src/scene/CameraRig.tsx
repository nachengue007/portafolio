import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

import { SCENE } from "./config";
import { scrollStore } from "./scrollStore";

/** La cámara avanza despacio con el scroll y responde apenas al mouse. */
export function CameraRig({ reduced }: { reduced: boolean }) {
  const s = useRef({ p: scrollStore.progress, x: 0, y: 0 });

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const k = s.current;

    k.p = reduced ? scrollStore.progress : MathUtils.damp(k.p, scrollStore.progress, 2.2, dt);
    k.x = MathUtils.damp(k.x, reduced ? 0 : scrollStore.pointerX, 2.4, dt);
    k.y = MathUtils.damp(k.y, reduced ? 0 : scrollStore.pointerY, 2.4, dt);

    camera.position.set(
      k.x * 1.2 + Math.sin(k.p * Math.PI * 1.5) * 1.1,
      k.y * 0.75 + 1 - k.p * 2.4,
      SCENE.cameraZ - k.p * SCENE.cameraDolly,
    );
    camera.lookAt(k.x * 0.9, k.y * 0.55 - k.p * 1.2, -24);
  });

  return null;
}
