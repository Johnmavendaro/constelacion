import { useEffect, useRef } from "react";
import { Paisaje as Motor } from "../paisajes.js";
import { coloresDe } from "../utilidades.js";

/* Vista a pantalla completa del paisaje de un planeta */
export default function Paisaje({ planeta, abierto, origen, onVolver, onExplorar, onMover }) {
  const lienzo = useRef(null);
  const volver = useRef(null);
  const toqueX = useRef(null);
  const propia = planeta.paisaje && planeta.paisaje.imagen;

  // arranca o cambia el dibujo animado cuando cambia el planeta
  useEffect(() => {
    if (propia) return;
    Motor.iniciar(lienzo.current, planeta.id);
    return () => Motor.detener();
  }, [planeta.id, propia]);

  useEffect(() => { if (abierto) volver.current.focus({ preventScroll: true }); }, [abierto]);

  const escena = propia ? planeta.paisaje.titulo || "" : Motor.titulo(planeta.id);

  return (
    <section className={"paisaje" + (abierto ? " abierto" : "")} aria-labelledby="paisaje-nombre"
      style={{ "--ox": origen.x + "px", "--oy": origen.y + "px", ...coloresDe(planeta) }}
      onTouchStart={(e) => { toqueX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (toqueX.current === null) return;
        const dx = e.changedTouches[0].clientX - toqueX.current; toqueX.current = null;
        if (Math.abs(dx) > 60) onMover(dx < 0 ? 1 : -1);
      }}>
      {/* key = planeta.id hace que la animación de entrada se repita al cambiar de mundo */}
      <div className="paisaje-escenario entrando" key={planeta.id}>
        {propia
          ? <img className="paisaje-imagen" src={planeta.paisaje.imagen} alt={"Paisaje de " + planeta.nombre} />
          : <canvas className="paisaje-lienzo" ref={lienzo} aria-hidden="true" />}
        <div className="paisaje-velo" aria-hidden="true" />
        <div className="paisaje-info">
          <p className="paisaje-sistema">{planeta.sistema}</p>
          <h2 id="paisaje-nombre">{planeta.nombre}</h2>
          <p className="paisaje-escena">{escena}</p>
          <p className="paisaje-lema">{planeta.lema}</p>
          {propia && planeta.paisaje.credito && <p className="paisaje-credito">Arte: {planeta.paisaje.credito}</p>}
          <div className="paisaje-acciones">
            <button className="boton boton-claro" onClick={onExplorar}>Lugares y personajes</button>
            <button className="boton paisaje-flecha" aria-label="Mundo anterior" onClick={() => onMover(-1)}>‹</button>
            <button className="boton paisaje-flecha" aria-label="Mundo siguiente" onClick={() => onMover(1)}>›</button>
          </div>
        </div>
      </div>
      <button className="boton paisaje-volver" ref={volver} onClick={onVolver}>← Volver al cosmos</button>
    </section>
  );
}
