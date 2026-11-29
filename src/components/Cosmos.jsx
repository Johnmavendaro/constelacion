import { useCallback, useEffect, useRef, useState } from "react";
import { PLANETAS, RUTA_HOID } from "../data.js";
import { coloresDe } from "../utilidades.js";

/* Mapa con los planetas y la Ruta de Hoid */
export default function Cosmos({ rutaActiva, activo, onElegir, orbes }) {
  const cosmos = useRef(null);
  const [lineas, setLineas] = useState([]);

  const centro = useCallback((id) => {
    const r = orbes.current[id].getBoundingClientRect(), c = cosmos.current.getBoundingClientRect();
    return { x: r.left + r.width / 2 - c.left, y: r.top + r.height / 2 - c.top };
  }, [orbes]);

  // la animación de flotar mueve los planetas; la ruta se congela al activarla
  useEffect(() => {
    function calcular() {
      if (!rutaActiva) return setLineas([]);
      setLineas(RUTA_HOID.slice(0, -1).map((id, i) => [centro(id), centro(RUTA_HOID[i + 1])]));
    }
    calcular();
    addEventListener("resize", calcular);
    return () => removeEventListener("resize", calcular);
  }, [rutaActiva, centro]);

  return (
    <main id="cosmos" className="cosmos" aria-label="Mapa del cosmos" ref={cosmos}>
      <svg className="rutas" aria-hidden="true">
        {lineas.map(([a, b], i) => <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />)}
      </svg>
      {PLANETAS.map((p, i) => {
        const enRuta = RUTA_HOID.includes(p.id);
        const clases = ["planeta",
          activo === p.id && "activo",
          rutaActiva && enRuta && "en-ruta",
          rutaActiva && !enRuta && "atenuado"].filter(Boolean).join(" ");
        return (
          <button key={p.id} className={clases} data-id={p.id} aria-label={"Explorar " + p.nombre}
            style={{ left: p.x + "%", top: p.y + "%", "--tam": p.tam + "px", animationDelay: -i * 0.9 + "s", ...coloresDe(p) }}
            onClick={() => onElegir(p.id)}>
            <span className="orbe" ref={(el) => { orbes.current[p.id] = el; }} />
            <span className="etiqueta">{p.nombre}</span>
          </button>
        );
      })}
    </main>
  );
}
