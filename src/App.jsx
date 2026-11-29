import { useEffect, useRef, useState } from "react";
import { PLANETAS } from "./data.js";
import { useLecturas, sinMovimiento } from "./utilidades.js";
import Estrellas from "./components/Estrellas.jsx";
import Cosmos from "./components/Cosmos.jsx";
import Paisaje from "./components/Paisaje.jsx";
import Panel from "./components/Panel.jsx";
import { ModalLecturas, ModalAcerca, VisorImagen } from "./components/Modales.jsx";

const buscar = (id) => PLANETAS.find((p) => p.id === id);

export default function App() {
  const [lecturas, setLecturas] = useLecturas();
  const [rutaActiva, setRutaActiva] = useState(false);
  // paisaje: id del planeta, si está montado (visible) y si está abierto (animación)
  const [paisaje, setPaisaje] = useState({ id: null, visible: false, abierto: false, origen: { x: 0, y: 0 } });
  const [panel, setPanel] = useState({ id: null, abierto: false });
  const [modal, setModal] = useState(lecturas ? null : "lecturas"); // primera visita: preguntar lecturas
  const [visor, setVisor] = useState(null);
  const orbes = useRef({});

  const origenDe = (id) => {
    const el = orbes.current[id];
    if (!el) return { x: innerWidth / 2, y: innerHeight / 2 };
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  function abrirPaisaje(id) {
    setPaisaje({ id, visible: true, abierto: false, origen: origenDe(id) });
    // dos cuadros: primero se monta cerrado, luego se anima la apertura
    requestAnimationFrame(() => requestAnimationFrame(() => setPaisaje((p) => ({ ...p, abierto: true }))));
  }

  const cerrarPanel = () => setPanel((p) => ({ ...p, abierto: false }));

  function cerrarPaisaje() {
    const id = paisaje.id;
    cerrarPanel();
    setPaisaje((p) => ({ ...p, abierto: false, origen: origenDe(id) }));
    setTimeout(() => {
      setPaisaje((p) => (p.abierto ? p : { ...p, visible: false })); // salvo que se haya vuelto a abrir
      const boton = document.querySelector(`.planeta[data-id="${id}"]`);
      if (boton) boton.focus({ preventScroll: true });
    }, sinMovimiento ? 0 : 650);
  }

  function moverPaisaje(paso) {
    const i = PLANETAS.findIndex((x) => x.id === paisaje.id);
    const sig = PLANETAS[(i + paso + PLANETAS.length) % PLANETAS.length].id;
    setPaisaje((p) => ({ ...p, id: sig }));
    if (panel.abierto) setPanel({ id: sig, abierto: true });
  }

  // teclado: Esc cierra lo de más arriba; flechas cambian de mundo
  const alTeclearRef = useRef(null);
  alTeclearRef.current = function (e) {
      if (e.key === "Escape") {
        if (visor) setVisor(null);
        else if (modal) setModal(null);
        else if (panel.abierto) cerrarPanel();
        else if (paisaje.abierto) cerrarPaisaje();
        return;
      }
      if (paisaje.abierto && !modal && !visor && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        if (e.target.tagName === "SELECT") return;
        moverPaisaje(e.key === "ArrowRight" ? 1 : -1);
      }
  };
  useEffect(() => {
    const alTeclear = (e) => alTeclearRef.current(e);
    addEventListener("keydown", alTeclear);
    return () => removeEventListener("keydown", alTeclear);
  }, []);

  const enPaisaje = paisaje.visible && paisaje.abierto;

  return (
    <>
      <Estrellas />
      <div className="nebulosa" aria-hidden="true" />

      <header className="cabecera">
        <div className="marca">
          <h1>Constelación</h1>
          <p>Un atlas de fans del universo de Brandon Sanderson</p>
        </div>
        <nav className="acciones">
          <button className="boton" aria-pressed={rutaActiva} title="Muestra los mundos que ha visitado Hoid"
            onClick={() => setRutaActiva((r) => !r)}>✦ Ruta de Hoid</button>
          <button className="boton" onClick={() => setModal("lecturas")}>📖 Mis lecturas</button>
          <button className="boton boton-sutil" onClick={() => setModal("acerca")}>Acerca de</button>
        </nav>
      </header>

      <Cosmos rutaActiva={rutaActiva} activo={paisaje.visible ? paisaje.id : null} onElegir={abrirPaisaje} orbes={orbes} />

      <p className="pista" style={{ opacity: enPaisaje || panel.abierto ? 0 : 1 }}>Toca un planeta para explorarlo</p>

      {paisaje.visible && (
        <Paisaje planeta={buscar(paisaje.id)} abierto={paisaje.abierto} origen={paisaje.origen}
          onVolver={cerrarPaisaje} onMover={moverPaisaje}
          onExplorar={() => setPanel({ id: paisaje.id, abierto: true })} />
      )}

      <Panel planeta={panel.id ? buscar(panel.id) : null} abierto={panel.abierto} lecturas={lecturas}
        onCerrar={cerrarPanel} onAbrirLecturas={() => setModal("lecturas")} onVerImagen={setVisor} />

      {modal === "lecturas" && (
        <ModalLecturas lecturas={lecturas} onCerrar={() => { if (!lecturas) setLecturas({}); setModal(null); }}
          onGuardar={(v) => { setLecturas(v); setModal(null); }} />
      )}
      {modal === "acerca" && <ModalAcerca onCerrar={() => setModal(null)} />}
      {visor && <VisorImagen personaje={visor} onCerrar={() => setVisor(null)} />}

      <footer className="pie">Proyecto de fans, no oficial · inspirado en la obra de Brandon Sanderson</footer>
    </>
  );
}
