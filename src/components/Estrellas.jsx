import { useEffect, useRef } from "react";
import { sinMovimiento } from "../utilidades.js";

/* Fondo de estrellas que titilan */
export default function Estrellas() {
  const lienzo = useRef(null);

  useEffect(() => {
    const c = lienzo.current, ctx = c.getContext("2d");
    let estrellas = [], anim = 0;
    function preparar() {
      const dpr = window.devicePixelRatio || 1;
      c.width = innerWidth * dpr; c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((innerWidth * innerHeight) / 2600);
      estrellas = Array.from({ length: n }, () => ({
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        r: Math.random() * 1.3 + 0.2, f: Math.random() * Math.PI * 2, v: Math.random() * 0.02 + 0.004,
      }));
    }
    function dibujar() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const s of estrellas) {
        s.f += s.v;
        ctx.globalAlpha = 0.35 + Math.sin(s.f) * 0.3 + 0.3;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.r > 1.2 ? "#f3e2b4" : "#dfe6ff"; ctx.fill();
      }
      if (!sinMovimiento) anim = requestAnimationFrame(dibujar);
    }
    function alRedimensionar() { preparar(); if (sinMovimiento) dibujar(); }
    preparar(); dibujar();
    addEventListener("resize", alRedimensionar);
    return () => { cancelAnimationFrame(anim); removeEventListener("resize", alRedimensionar); };
  }, []);

  return <canvas id="estrellas" ref={lienzo} aria-hidden="true" />;
}
