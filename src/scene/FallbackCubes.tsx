import { useEffect, useMemo, useState } from "react";

import { COLORS, QUALITY, SCENE } from "./config";
import { generateLayout } from "./layout";
import { scrollStore, subscribeScroll } from "./scrollStore";

const COUNT = 28;

/**
 * Fallback sin WebGL: el mismo layout, en 2D con CSS.
 * Sigue la misma regla: más scroll, más bloques, y los ya revelados se quedan.
 */
export function FallbackCubes() {
  const specs = useMemo(() => generateLayout(Math.min(COUNT, QUALITY.low.maxCubes)), []);
  const [revealed, setRevealed] = useState<number>(SCENE.startCubes);

  useEffect(() => {
    const update = () => {
      const target = Math.round(SCENE.startCubes + (COUNT - SCENE.startCubes) * scrollStore.progress);
      setRevealed((prev) => Math.max(prev, target));
    };
    update();
    return subscribeScroll(update);
  }, []);

  return (
    <div className="fallback-cubes" aria-hidden>
      {specs.map((c, i) => {
        const on = i < revealed;
        const px = Math.max(18, c.size * 26);
        return (
          <span
            key={i}
            className="fallback-cube"
            style={{
              left: `${(c.nx * 0.5 + 0.5) * 100}%`,
              top: `${(c.ny * 0.5 + 0.5) * 100}%`,
              width: px,
              height: px,
              background: c.accent ? COLORS.accent : COLORS.cube,
              opacity: on ? Math.max(0.25, 1 - Math.abs(c.z) / 90) : 0,
              transform: `translate(-50%, -50%) rotate(${(c.phase * 57.3) % 90}deg) scale(${on ? 1 : 0.2})`,
            }}
          />
        );
      })}
    </div>
  );
}
