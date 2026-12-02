"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AcupunctureScene } from "./AcupunctureScene";

/**
 * Hueco donde va el objeto 3D. Si la página está dentro del efecto Particle Scroll en modo html-in-canvas
 * (Chrome de escritorio), los <canvas> WebGL no se pintan allí: entonces el objeto 3D se dibuja encima,
 * fija en pantalla, siguiendo la posición del hueco en cada cuadro.
 */
export function HeroObject() {
  const slot = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"inline" | "overlay" | null>(null);

  useEffect(() => {
    // Se decide en el cliente: depende de dónde quedó montado el hueco.
    setMode(slot.current?.closest("canvas") ? "overlay" : "inline");
  }, []);

  useEffect(() => {
    if (mode !== "overlay") return;
    let raf = 0;
    const follow = () => {
      const s = slot.current;
      const l = layer.current;
      if (s && l) {
        const r = s.getBoundingClientRect();
        const visible = r.bottom > 0 && r.top < window.innerHeight;
        l.style.transform = `translate(${r.left}px, ${r.top}px)`;
        l.style.width = `${r.width}px`;
        l.style.height = `${r.height}px`;
        l.style.visibility = visible ? "visible" : "hidden";
      }
      raf = requestAnimationFrame(follow);
    };
    raf = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  return (
    <div ref={slot} className="absolute inset-0" aria-hidden="true">
      {mode === "inline" && <AcupunctureScene className="h-full w-full" />}
      {mode === "overlay" &&
        createPortal(
          <div ref={layer} className="fixed left-0 top-0 z-40 pointer-events-none" style={{ visibility: "hidden" }}>
            <AcupunctureScene className="h-full w-full" />
          </div>,
          document.body,
        )}
    </div>
  );
}
