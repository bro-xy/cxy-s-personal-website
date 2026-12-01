"use client";

import { useEffect, useRef } from "react";

export function Bloom() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let active = true;
    let dispose: (() => void) | undefined;
    import("./bloom-scene").then(({ mountBloom }) => {
      if (active) dispose = mountBloom(canvas);
    }).catch(() => { /* The printed cover stays visible without WebGL. */ });
    return () => { active = false; dispose?.(); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
