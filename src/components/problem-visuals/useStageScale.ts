"use client";

import { useLayoutEffect, useState } from "react";

/**
 * Scale factor that makes a fixed-size stage cover its panel (like object-fit: cover).
 * Problem visuals are designed on a fixed stage and scaled to whatever panel they sit in.
 */
export function useStageScale(ref: React.RefObject<HTMLDivElement | null>, stageW: number, stageH: number) {
  const [scale, setScale] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const { width, height } = el.getBoundingClientRect();
      setScale(Math.max(width / stageW, height / stageH));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, stageW, stageH]);
  return scale;
}
