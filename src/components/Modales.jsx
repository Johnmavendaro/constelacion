import { useEffect, useRef, useState } from "react";
import { SAGAS } from "../data.js";

function Modal({ titulo, idTitulo, onCerrar, children, clase = "" }) {
  const caja = useRef(null);
  useEffect(() => {
    const f = caja.current.querySelector("select, button:not(.cerrar)") || caja.current.querySelector("button");
    if (f) f.focus();
  }, []);
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby={idTitulo}
      onClick={(e) => { if (e.target === e.currentTarget) onCerrar(); }}>
      <div className={"modal-caja " + clase} ref={caja}>
        <button className="cerrar" aria-label="Cerrar" onClick={onCerrar}>×</button>
        {titulo && <h2 id={idTitulo}>{titulo}</h2>}
        {children}
      </div>
    </div>
  );
}

export function ModalLecturas({ lecturas, onGuardar, onCerrar }) {
  const [valores, setValores] = useState(() => ({ ...(lecturas || {}) }));
  const todo = () => setValores(Object.fromEntries(SAGAS.map((s) => [s.id, s.libros.length])));

  return (
    <Modal titulo="¿Qué has leído?" idTitulo="lecturas-titulo" onCerrar={onCerrar}>
      <p className="modal-intro">Escondemos lo que pasa en libros que aún no has leído. Puedes cambiarlo cuando quieras.</p>
      <div className="atajos">
        <button className="boton boton-sutil" onClick={() => setValores({})}>No he leído nada</button>
        <button className="boton boton-sutil" onClick={todo}>Lo he leído todo</button>
      </div>
      <form className="form-lecturas" onSubmit={(e) => e.preventDefault()}>
        {SAGAS.map((s) => (
          <label key={s.id}>{s.nombre}
            <select value={valores[s.id] || 0} onChange={(e) => setValores({ ...valores, [s.id]: Number(e.target.value) })}>
              <option value={0}>No lo he empezado</option>
              {s.libros.map((l, i) => (
                <option key={l} value={i + 1}>{s.libros.length > 1 ? `Hasta el ${i + 1}: ` : ""}{l}</option>
              ))}
            </select>
          </label>
        ))}
      </form>
      <button className="boton boton-principal"
        onClick={() => onGuardar(Object.fromEntries(SAGAS.map((s) => [s.id, valores[s.id] || 0])))}>Guardar</button>
    </Modal>
  );
}

export function ModalAcerca({ onCerrar }) {
  return (
    <Modal titulo="Acerca de este proyecto" idTitulo="acerca-titulo" onCerrar={onCerrar}>
      <p>Constelación es un proyecto <strong>hecho por un fan para fans</strong>, sin ánimo de lucro.</p>
      <p><strong>No es oficial</strong> ni está respaldado por Brandon Sanderson ni por Dragonsteel. Los nombres, mundos y personajes pertenecen a sus autores.</p>
      <p>Las ilustraciones de fans se publican solo con permiso de cada artista y con su crédito.</p>
    </Modal>
  );
}

/* Imagen grande de un personaje (se abre al hacer clic en su nombre) */
export function VisorImagen({ personaje, onCerrar }) {
  return (
    <Modal idTitulo="visor-titulo" onCerrar={onCerrar} clase="visor">
      <figure>
        <img src={personaje.imagen} alt={"Ilustración de " + personaje.nombre} />
        <figcaption>
          <span className="rol">{personaje.rol}</span>
          <h2 id="visor-titulo">{personaje.nombre}</h2>
          {personaje.credito && (
            <p className="credito">
              Arte: {personaje.enlace
                ? <a href={personaje.enlace} target="_blank" rel="noopener noreferrer">{personaje.credito}</a>
                : personaje.credito}
            </p>
          )}
        </figcaption>
      </figure>
    </Modal>
  );
}
