import { useEffect, useState } from "react";

const CLAVE = "constelacion.lecturas";

/* Lecturas del usuario (filtro de spoilers), guardadas en el navegador */
export function useLecturas() {
  const [lecturas, setLecturas] = useState(() => {
    try {
      const guardado = JSON.parse(localStorage.getItem(CLAVE));
      if (guardado && typeof guardado === "object") return guardado;
    } catch { /* almacenamiento no disponible */ }
    return null; // primera visita
  });
  useEffect(() => {
    if (!lecturas) return;
    try { localStorage.setItem(CLAVE, JSON.stringify(lecturas)); } catch { /* sin almacenamiento */ }
  }, [lecturas]);
  return [lecturas, setLecturas];
}

export function esVisible(req, lecturas) {
  return Object.entries(req || {}).every(([saga, libro]) => ((lecturas && lecturas[saga]) || 0) >= libro);
}

export function coloresDe(p) {
  return { "--c1": p.colores[0], "--c2": p.colores[1], "--c3": p.colores[2] };
}

export const sinMovimiento = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
