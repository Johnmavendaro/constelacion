import { useEffect, useRef, useState } from "react";
import { coloresDe, esVisible } from "../utilidades.js";

/* Panel lateral con los lugares y personajes de un planeta */
export default function Panel({ planeta, abierto, lecturas, onCerrar, onAbrirLecturas, onVerImagen }) {
  const [pestana, setPestana] = useState("lugares");
  const cerrar = useRef(null);

  useEffect(() => { if (abierto) cerrar.current.focus({ preventScroll: true }); }, [abierto, planeta]);

  if (!planeta) return <aside className="panel" aria-hidden="true" />;

  const lista = planeta[pestana];
  const visibles = lista.filter((x) => esVisible(x.req, lecturas));
  const ocultos = lista.length - visibles.length;

  return (
    <aside className={"panel" + (abierto ? " abierto" : "")} aria-hidden={!abierto} aria-labelledby="panel-titulo" style={coloresDe(planeta)}>
      <button className="cerrar" ref={cerrar} aria-label="Cerrar" onClick={onCerrar}>×</button>
      <div className="panel-cabecera">
        <div className="panel-orbe" />
        <div>
          <p className="panel-sistema">{planeta.sistema}</p>
          <h2 id="panel-titulo">{planeta.nombre}</h2>
          <p className="panel-lema">{planeta.lema}</p>
        </div>
      </div>
      <div className="panel-datos">
        {[["Shards", planeta.shards], ["Magia", planeta.magia], ["Libros", planeta.sagas]].map(([k, v]) => (
          <div className="dato" key={k}><span>{k}</span><strong>{v}</strong></div>
        ))}
      </div>
      <div className="pestanas" role="tablist">
        {[["lugares", "Lugares"], ["personajes", "Personajes"]].map(([id, texto]) => (
          <button key={id} role="tab" className={"pestana" + (pestana === id ? " activa" : "")}
            aria-selected={pestana === id} onClick={() => setPestana(id)}>{texto}</button>
        ))}
      </div>

      <div className="panel-contenido" key={planeta.id + pestana}>
        {!visibles.length && <p className="vacio">Aquí todavía no hay nada que puedas ver sin spoilers.</p>}
        {pestana === "lugares"
          ? visibles.map((l, i) => (
              <article key={l.nombre} className="tarjeta" style={{ animationDelay: i * 60 + "ms" }}>
                <h3>{l.nombre}</h3><p>{l.texto}</p>
              </article>))
          : visibles.map((c, i) => (
              <Personaje key={c.nombre} c={c} i={i} lecturas={lecturas} onVerImagen={onVerImagen} />))}
      </div>

      {ocultos > 0 && (
        <p className="aviso-spoilers">
          🔒 {ocultos} {ocultos === 1 ? "elemento oculto" : "elementos ocultos"} por spoilers.{" "}
          <button type="button" onClick={onAbrirLecturas}>Cambiar mis lecturas</button>
        </p>
      )}
    </aside>
  );
}

function Personaje({ c, i, lecturas, onVerImagen }) {
  const [expandido, setExpandido] = useState(false);
  const hechos = (c.hechos || []).filter((h) => esVisible(h.req, lecturas));
  const alternar = () => hechos.length && setExpandido((e) => !e);
  const ver = (e) => { e.stopPropagation(); onVerImagen(c); };

  return (
    <article className={"tarjeta personaje" + (expandido ? " expandido" : "")} style={{ animationDelay: i * 60 + "ms" }}
      onClick={alternar}>
      {c.imagen
        ? <button className="retrato con-imagen" onClick={ver} aria-label={"Ver imagen de " + c.nombre}>
            <img src={c.imagen} alt="" loading="lazy" />
          </button>
        : <div className="retrato">{c.nombre.charAt(0)}</div>}
      <div>
        <span className="rol">{c.rol}</span>
        {c.imagen
          ? <h3><button className="nombre-enlace" onClick={ver} title="Ver imagen">{c.nombre} <span aria-hidden="true">🖼</span></button></h3>
          : <h3>{c.nombre}</h3>}
        <p>{c.texto}</p>
        {hechos.length > 0 && (
          <button className="mas" onClick={(e) => { e.stopPropagation(); alternar(); }} aria-expanded={expandido}>
            {expandido ? "Ocultar" : "Ver"} hechos clave ({hechos.length}) {expandido ? "▴" : "▾"}
          </button>
        )}
      </div>
      {hechos.length > 0 && <ul className="hechos">{hechos.map((h) => <li key={h.texto}>{h.texto}</li>)}</ul>}
    </article>
  );
}
