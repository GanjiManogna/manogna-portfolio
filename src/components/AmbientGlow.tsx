"use client";

import { useEffect, useRef } from "react";

export default function AmbientGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pointer = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const element = glow.current;
    if (!element) return;

    let frame = 0;
    const move = (event: PointerEvent) => {
      if (!pointer.matches || frame) return;
      frame = requestAnimationFrame(() => {
        element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        element.dataset.visible = "true";
        frame = 0;
      });
    };
    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      delete element.dataset.visible;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      hide();
    };
  }, []);

  return <div ref={glow} className="ambient-glow" aria-hidden="true" />;
}
