/*
  PAISAJES
  --------
  Cada planeta tiene un paisaje ilustrado que se dibuja con código (no usa arte
  oficial). Si consigues una ilustración con permiso del artista, puedes
  reemplazarlo desde src/data.js agregando al planeta (archivo en public/img):
    paisaje: { imagen: "img/roshar-paisaje.jpg", credito: "Nombre del artista (enlace)" }

  Coordenadas: x, y, base, amp, r... son fracciones de la pantalla (0 a 1).
  "prof" es la profundidad para el efecto de paralaje (0 = lejos, 1 = cerca).
*/

export const PAISAJES = {
  yolen: {
    titulo: "Ecos de la Fragmentación",
    cielo: ["#140d04", "#5a3d12", "#e8c477"],
    rayos: { x: 0.5, y: 0.62, color: "rgba(255,232,170,0.07)", n: 18 },
    astros: [{ x: 0.5, y: 0.62, r: 0.13, color: "#fff6d6", brillo: 4 }],
    capas: [
      { tipo: "montes", color: "#8a6630", base: 0.74, amp: 0.2, prof: 0.08, semilla: 3 },
      { tipo: "montes", color: "#4a3410", base: 0.82, amp: 0.14, prof: 0.22, semilla: 9 },
      { tipo: "dunas", color: "#1a1105", base: 0.93, amp: 0.07, prof: 0.5, semilla: 4 },
    ],
    particulas: [{ tipo: "destellos", colores: ["#ffe9a8", "#fff6d6"], n: 110 }],
  },

  roshar: {
    titulo: "Mesetas bajo la alta tormenta",
    cielo: ["#070f18", "#1f4058", "#7aa2b0"],
    astros: [{ x: 0.18, y: 0.26, r: 0.04, color: "#e8f4ff", brillo: 3 }],
    capas: [
      { tipo: "montes", color: "#3d5a68", base: 0.62, amp: 0.12, prof: 0.06, semilla: 2 },
      { tipo: "mesetas", color: "#29404b", base: 0.72, amp: 0.07, prof: 0.18, semilla: 5 },
      { tipo: "mesetas", color: "#15232b", base: 0.84, amp: 0.09, prof: 0.38, semilla: 8 },
      { tipo: "dunas", color: "#081016", base: 0.97, amp: 0.05, prof: 0.7, semilla: 1 },
    ],
    niebla: [{ y: 0.7, alto: 0.12, color: "rgba(170,210,225,0.10)" }],
    relampagos: true,
    particulas: [{ tipo: "lluvia", colores: ["rgba(200,230,245,0.35)"], n: 260 }],
  },

  scadrial: {
    titulo: "Una ciudad bajo la ceniza",
    cielo: ["#140a08", "#4a2418", "#a3533a"],
    astros: [{ x: 0.7, y: 0.34, r: 0.06, color: "#ff8a5c", brillo: 3 }],
    capas: [
      { tipo: "montes", color: "#3e2a24", base: 0.68, amp: 0.15, prof: 0.08, semilla: 6 },
      { tipo: "ciudad", estilo: "agujas", color: "#1f1410", base: 0.8, amp: 0.24, desde: 0.08, hasta: 0.72, luces: "#ffb070", prof: 0.22, semilla: 3 },
      { tipo: "dunas", color: "#0f0806", base: 0.92, amp: 0.06, prof: 0.5, semilla: 2 },
    ],
    niebla: [
      { y: 0.78, alto: 0.1, color: "rgba(225,220,215,0.13)" },
      { y: 0.9, alto: 0.12, color: "rgba(225,220,215,0.16)" },
    ],
    particulas: [
      { tipo: "bruma", colores: ["rgba(230,226,222,0.06)"], n: 14 },
      { tipo: "ceniza", colores: ["#5c534e", "#8a817b", "#2b2522"], n: 170 },
    ],
  },

  nalthis: {
    titulo: "Una ciudad de mil colores",
    cielo: ["#24186a", "#c2508a", "#ffb36b"],
    astros: [{ x: 0.78, y: 0.55, r: 0.07, color: "#fff0c0", brillo: 3 }],
    capas: [
      { tipo: "montes", color: "#6b3a8a", base: 0.66, amp: 0.16, prof: 0.08, semilla: 4 },
      { tipo: "bosque", color: "#3a1e52", base: 0.78, amp: 0.05, alto: 0.06, prof: 0.16, semilla: 7 },
      { tipo: "ciudad", estilo: "cupulas", paleta: ["#e04f7a", "#f2b134", "#3fb6a8", "#5a7be0", "#d65fd0", "#ff7b54"],
        color: "#2a103a", base: 0.86, amp: 0.2, desde: 0.05, hasta: 0.95, luces: "#fff3c4", prof: 0.3, semilla: 11 },
      { tipo: "dunas", color: "#1c0a26", base: 0.95, amp: 0.04, prof: 0.55, semilla: 3 },
    ],
    particulas: [{ tipo: "destellos", colores: ["#ff8fc7", "#ffe08a", "#8affe0", "#9fb0ff"], n: 90 }],
  },

  sel: {
    titulo: "Los muros de una ciudad caída",
    cielo: ["#050817", "#1b2a63", "#5a6fb8"],
    astros: [{ x: 0.24, y: 0.24, r: 0.045, color: "#e6ecff", brillo: 3 }],
    estrellas: 140,
    capas: [
      { tipo: "montes", color: "#2b3a78", base: 0.7, amp: 0.12, prof: 0.06, semilla: 8 },
      { tipo: "muralla", color: "#18204a", base: 0.84, amp: 0.3, prof: 0.2, semilla: 2, glifos: "rgba(170,200,255,0.9)" },
      { tipo: "dunas", color: "#060918", base: 0.95, amp: 0.05, prof: 0.5, semilla: 6 },
    ],
    particulas: [{ tipo: "destellos", colores: ["#9fb6ff", "#cfdcff"], n: 70 }],
  },

  taldain: {
    titulo: "Arena blanca bajo un sol que no se pone",
    cielo: ["#6aa4cf", "#cfe2ee", "#fff3d6"],
    astros: [{ x: 0.5, y: 0.28, r: 0.09, color: "#fffbe8", brillo: 5 }],
    capas: [
      { tipo: "dunas", color: "#d3c4a6", base: 0.72, amp: 0.1, prof: 0.08, semilla: 2 },
      { tipo: "dunas", color: "#e9dfca", base: 0.82, amp: 0.1, prof: 0.22, semilla: 5 },
      { tipo: "dunas", color: "#f8f3ea", base: 0.93, amp: 0.08, prof: 0.5, semilla: 9 },
    ],
    particulas: [{ tipo: "arena", colores: ["rgba(255,250,235,0.7)"], n: 140 }],
  },

  threnody: {
    titulo: "Un bosque que exige silencio",
    cielo: ["#030506", "#0d1512", "#25302a"],
    astros: [{ x: 0.72, y: 0.22, r: 0.04, color: "#d8e0d6", brillo: 2 }],
    estrellas: 60,
    capas: [
      { tipo: "bosque", color: "#121b16", base: 0.7, amp: 0.05, alto: 0.13, prof: 0.08, semilla: 3 },
      { tipo: "bosque", color: "#0a110d", base: 0.82, amp: 0.05, alto: 0.2, prof: 0.22, semilla: 6 },
      { tipo: "bosque", color: "#030605", base: 0.96, amp: 0.04, alto: 0.3, prof: 0.5, semilla: 9 },
    ],
    niebla: [{ y: 0.76, alto: 0.14, color: "rgba(200,215,205,0.09)" }],
    particulas: [
      { tipo: "bruma", colores: ["rgba(210,225,215,0.05)"], n: 12 },
      { tipo: "almas", colores: ["rgba(235,245,240,0.6)"], n: 14 },
    ],
  },

  lumar: {
    titulo: "Un mar que no es de agua",
    cielo: ["#04120f", "#0f3a34", "#2d7a5e"],
    estrellas: 50,
    astros: [
      { x: 0.14, y: 0.2, r: 0.035, color: "#ffd27a", brillo: 2.5 },
      { x: 0.32, y: 0.1, r: 0.02, color: "#9ee6ff", brillo: 2.5 },
      { x: 0.58, y: 0.17, r: 0.05, color: "#7dffb0", brillo: 3 },
      { x: 0.8, y: 0.09, r: 0.025, color: "#ff8f8f", brillo: 2.5 },
      { x: 0.9, y: 0.3, r: 0.03, color: "#e0a8ff", brillo: 2.5 },
    ],
    capas: [
      { tipo: "olas", color: "#0c4a32", cresta: "rgba(110,240,170,0.5)", base: 0.6, prof: 0.2 },
      { tipo: "barco", color: "#04100b", x: 0.64, base: 0.68, prof: 0.3 },
    ],
    particulas: [{ tipo: "esporas", colores: ["#7dffb0", "#c2ffd9", "#3fd98a"], n: 150 }],
  },

  komashi: {
    titulo: "Piedras apiladas en la penumbra",
    cielo: ["#0b0612", "#2c1630", "#7a3a30"],
    astros: [{ x: 0.62, y: 0.3, r: 0.05, color: "#ffcf9a", brillo: 3.5 }],
    capas: [
      { tipo: "montes", color: "#3a1f30", base: 0.66, amp: 0.1, prof: 0.08, semilla: 5 },
      { tipo: "ciudad", estilo: "torres", color: "#1a0e18", base: 0.8, amp: 0.16, desde: 0.0, hasta: 1, luces: "#ffb36b", prof: 0.2, semilla: 7 },
      { tipo: "cairns", color: "#5a3a2c", base: 0.92, amp: 0.04, prof: 0.45, semilla: 4, brillo: "rgba(255,190,120,0.55)" },
    ],
    niebla: [{ y: 0.84, alto: 0.12, color: "rgba(255,170,120,0.06)" }],
    particulas: [{ tipo: "brasas", colores: ["#ffb36b", "#ff7b3a", "#ffd9a0"], n: 70 }],
  },

  canticle: {
    titulo: "Huyendo del amanecer",
    cielo: ["#1a0600", "#7a2400", "#ffb347"],
    astros: [{ x: 0.5, y: 0.9, r: 0.22, color: "#fff1b0", brillo: 2.2 }],
    capas: [
      { tipo: "dunas", color: "#5a1d00", base: 0.8, amp: 0.05, prof: 0.08, semilla: 3 },
      { tipo: "ciudad", estilo: "torres", color: "#1e0800", base: 0.87, amp: 0.13, desde: 0, hasta: 0.28, luces: "#ffd27a", prof: 0.28, semilla: 5, mover: 14 },
      { tipo: "dunas", color: "#0e0300", base: 0.96, amp: 0.05, prof: 0.5, semilla: 8 },
    ],
    particulas: [{ tipo: "brasas", colores: ["#ffd27a", "#ff8a3a", "#ff5a1a"], n: 130 }],
  },
};

/* ---------- Motor de dibujo ---------- */
export const Paisaje = (function () {
  "use strict";
  const MARGEN = 80; // px extra a cada lado para el paralaje

  function azar(seed) {
    let s = seed * 9973 + 17;
    return function () {
      s |= 0; s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function ruido(r, octavas, base) {
    const ondas = Array.from({ length: octavas }, (_, i) => ({
      f: (base || 2.5) * Math.pow(2.1, i) * (0.8 + r() * 0.5), p: r() * Math.PI * 2, a: Math.pow(0.5, i),
    }));
    const total = ondas.reduce((s, o) => s + o.a, 0);
    return (x) => ondas.reduce((s, o) => s + Math.sin(x * o.f * Math.PI * 2 + o.p) * o.a, 0) / total;
  }

  /* --- Constructores de capas: devuelven { ruta: Path2D, luces?: [], extra?: fn } --- */
  const capas = {
    montes(c, W, H) {
      const r = azar(c.semilla || 1), n = ruido(r, 5, 1.6);
      const p = new Path2D(); p.moveTo(-MARGEN, H);
      for (let x = -MARGEN; x <= W + MARGEN; x += 5) {
        const v = n(x / W) * 0.5 + 0.5;
        p.lineTo(x, H * c.base - Math.pow(v, 1.3) * H * c.amp);
      }
      p.lineTo(W + MARGEN, H); p.closePath();
      return { ruta: p };
    },
    dunas(c, W, H) {
      const r = azar(c.semilla || 1), n = ruido(r, 2, 1.1);
      const p = new Path2D(); p.moveTo(-MARGEN, H);
      for (let x = -MARGEN; x <= W + MARGEN; x += 6) p.lineTo(x, H * c.base - (n(x / W) * 0.5 + 0.5) * H * c.amp);
      p.lineTo(W + MARGEN, H); p.closePath();
      return { ruta: p };
    },
    mesetas(c, W, H) {
      const r = azar(c.semilla || 1);
      const p = new Path2D(); p.moveTo(-MARGEN, H);
      let x = -MARGEN;
      while (x < W + MARGEN) {
        const ancho = W * (0.07 + r() * 0.16), y = H * c.base - r() * H * c.amp, bisel = 3 + r() * 5;
        const hueco = 6 + r() * 20;
        p.lineTo(x, y + bisel * 2); p.lineTo(x + bisel, y); p.lineTo(x + ancho - bisel, y + r() * 2);
        p.lineTo(x + ancho, y + bisel * 2);
        p.lineTo(x + ancho + hueco * 0.35, H); p.lineTo(x + ancho + hueco * 0.65, H);
        x += ancho + hueco;
      }
      p.lineTo(W + MARGEN, H); p.closePath();
      return { ruta: p };
    },
    bosque(c, W, H) {
      const r = azar(c.semilla || 1), n = ruido(r, 2, 1.3);
      const suelo = (x) => H * c.base - (n(x / W) * 0.5 + 0.5) * H * c.amp;
      const p = new Path2D(); p.moveTo(-MARGEN, H);
      for (let x = -MARGEN; x <= W + MARGEN; x += 6) p.lineTo(x, suelo(x));
      p.lineTo(W + MARGEN, H); p.closePath();
      for (let x = -MARGEN; x <= W + MARGEN; x += 7 + r() * 14) {
        const alto = H * c.alto * (0.5 + r() * 0.8), ancho = alto * (0.28 + r() * 0.12), y = suelo(x) + 4;
        for (let k = 0; k < 3; k++) { // pino de tres pisos
          const top = y - alto + (alto * k) / 4.2, w = ancho * (0.55 + k * 0.25);
          p.moveTo(x, top); p.lineTo(x + w / 2, top + alto * 0.45); p.lineTo(x - w / 2, top + alto * 0.45); p.closePath();
        }
        p.rect(x - ancho * 0.05, y - alto * 0.2, ancho * 0.1, alto * 0.2);
      }
      return { ruta: p };
    },
    ciudad(c, W, H) {
      const r = azar(c.semilla || 1);
      const p = new Path2D(), luces = [], piezas = [];
      const suelo = H * c.base, x0 = W * c.desde, x1 = W * c.hasta;
      if (!c.mover) p.rect(-MARGEN, suelo, W + MARGEN * 2, H - suelo);
      for (let x = x0; x < x1;) {
        const ancho = 10 + r() * (c.estilo === "agujas" ? 22 : 34);
        const alto = H * c.amp * (0.25 + Math.pow(r(), 1.6) * 0.85);
        const top = suelo - alto;
        const forma = new Path2D();
        forma.rect(x, top, ancho, alto + 1);
        if (c.estilo === "agujas" && r() > 0.35) {
          forma.moveTo(x, top); forma.lineTo(x + ancho / 2, top - alto * (0.3 + r() * 0.5)); forma.lineTo(x + ancho, top); forma.closePath();
        } else if (c.estilo === "cupulas" && r() > 0.3) {
          forma.moveTo(x + ancho, top); forma.arc(x + ancho / 2, top + 1, ancho / 2, 0, Math.PI, true); forma.closePath();
          if (r() > 0.6) forma.rect(x + ancho / 2 - 1, top - ancho / 2 - 8, 2, 9);
        } else if (c.estilo === "torres" && r() > 0.6) {
          forma.moveTo(x - 3, top); forma.lineTo(x + ancho / 2, top - ancho * 0.6); forma.lineTo(x + ancho + 3, top); forma.closePath();
        }
        const color = c.paleta ? c.paleta[Math.floor(r() * c.paleta.length)] : null;
        piezas.push({ forma, color });
        if (!color) p.addPath(forma);
        for (let wy = top + 6; wy < suelo - 6; wy += 9) {
          for (let wx = x + 3; wx < x + ancho - 4; wx += 7) {
            if (r() < 0.22) luces.push({ x: wx, y: wy, f: r() * 6.28, v: 0.5 + r() * 2 });
          }
        }
        x += ancho + r() * 6;
      }
      return { ruta: p, luces, piezas: c.paleta ? piezas : null, ancho: x1 - x0 };
    },
    muralla(c, W, H) {
      const r = azar(c.semilla || 1);
      const p = new Path2D(), glifos = [];
      const suelo = H * c.base, alto = H * c.amp;
      p.moveTo(-MARGEN, H);
      let x = -MARGEN;
      while (x < W + MARGEN) {
        const tramo = 60 + r() * 140;
        const roto = r() < 0.25;
        const torre = !roto && r() < 0.3;
        const h = roto ? alto * (0.35 + r() * 0.3) : alto * (torre ? 1.15 : 0.92 + r() * 0.08);
        const top = suelo - h;
        if (roto) {
          let px = x; p.lineTo(px, top);
          while (px < x + tramo) { px += 6 + r() * 12; p.lineTo(Math.min(px, x + tramo), top + (r() - 0.5) * 26); }
        } else {
          for (let px = x; px < x + tramo; px += 14) {
            p.lineTo(px, top); p.lineTo(px, top - 7); p.lineTo(Math.min(px + 7, x + tramo), top - 7); p.lineTo(Math.min(px + 7, x + tramo), top);
          }
          if (r() < 0.5) glifos.push({ x: x + tramo / 2, y: top + h * 0.35, s: 10 + r() * 8, f: r() * 6.28 });
        }
        p.lineTo(x + tramo, top);
        x += tramo;
      }
      p.lineTo(W + MARGEN, H); p.closePath();
      return { ruta: p, glifos };
    },
    cairns(c, W, H) {
      const r = azar(c.semilla || 1), n = ruido(r, 2, 1.2);
      const suelo = (x) => H * c.base - (n(x / W) * 0.5 + 0.5) * H * c.amp;
      const p = new Path2D(), puntos = [];
      p.moveTo(-MARGEN, H);
      for (let x = -MARGEN; x <= W + MARGEN; x += 6) p.lineTo(x, suelo(x));
      p.lineTo(W + MARGEN, H); p.closePath();
      for (let x = 20; x < W; x += 50 + r() * 140) {
        let y = suelo(x) + 2, tam = 14 + r() * 12;
        const piedras = 3 + Math.floor(r() * 4);
        for (let k = 0; k < piedras; k++) {
          const rx = tam * (1 - k * 0.13), ry = rx * 0.55, dx = (r() - 0.5) * 4;
          p.ellipse(x + dx, y - ry, rx, ry, 0, 0, Math.PI * 2);
          y -= ry * 1.75;
        }
        puntos.push({ x, y, f: r() * 6.28 });
      }
      return { ruta: p, puntos };
    },
    olas() { return { animada: true }; },
    barco() { return { animada: true }; },
  };

  /* --- Partículas --- */
  const fisica = {
    lluvia: (r, W, H) => ({ x: r() * W * 1.2, y: r() * H, vx: -2.6, vy: 13 + r() * 6, l: 10 + r() * 10 }),
    ceniza: (r, W, H) => ({ x: r() * W, y: r() * H, vx: 0.2 + r() * 0.4, vy: 0.4 + r() * 0.9, s: 0.8 + r() * 2, f: r() * 6.28 }),
    esporas: (r, W, H) => ({ x: r() * W, y: r() * H, vx: (r() - 0.5) * 0.3, vy: -0.15 - r() * 0.45, s: 0.8 + r() * 1.8, f: r() * 6.28 }),
    arena: (r, W, H) => ({ x: r() * W, y: H * (0.55 + r() * 0.45), vx: 4 + r() * 7, vy: (r() - 0.5) * 0.4, l: 4 + r() * 10 }),
    brasas: (r, W, H) => ({ x: r() * W, y: r() * H, vx: (r() - 0.5) * 0.5, vy: -0.4 - r() * 1, s: 0.8 + r() * 1.6, f: r() * 6.28 }),
    destellos: (r, W, H) => ({ x: r() * W, y: r() * H, vx: (r() - 0.5) * 0.15, vy: -0.05 - r() * 0.25, s: 0.6 + r() * 1.8, f: r() * 6.28 }),
    almas: (r, W, H) => ({ x: r() * W, y: H * (0.55 + r() * 0.4), vx: (r() - 0.5) * 0.25, vy: -0.05 - r() * 0.1, s: 6 + r() * 10, f: r() * 6.28 }),
    bruma: (r, W, H) => ({ x: r() * W, y: H * (0.5 + r() * 0.5), vx: 0.15 + r() * 0.35, vy: 0, s: 90 + r() * 160, f: r() * 6.28 }),
  };

  let lienzo, ctx, cfg, W, H, dpr, construidas, parts, estrellasFijas;
  let anim = 0, t0 = 0, raton = { x: 0, y: 0, tx: 0, ty: 0 }, rayo = null;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function preparar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = lienzo.clientWidth; H = lienzo.clientHeight;
    lienzo.width = W * dpr; lienzo.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    construidas = cfg.capas.map((c) => capas[c.tipo](c, W, H));
    const r = azar(42);
    const escala = Math.min(1.4, (W * H) / (1280 * 760));
    parts = [];
    (cfg.particulas || []).forEach((def) => {
      const n = Math.round(def.n * escala);
      for (let i = 0; i < n; i++) {
        const q = fisica[def.tipo](r, W, H);
        q.tipo = def.tipo; q.color = def.colores[i % def.colores.length];
        parts.push(q);
      }
    });
    estrellasFijas = Array.from({ length: cfg.estrellas || 0 }, () => ({ x: r() * W, y: r() * H * 0.6, s: r() * 1.2 + 0.2, f: r() * 6.28 }));
  }

  function cielo() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, cfg.cielo[0]); g.addColorStop(0.55, cfg.cielo[1]); g.addColorStop(1, cfg.cielo[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  function dibujarAstros(t) {
    const m = Math.min(W, H);
    for (const e of estrellasFijas) {
      ctx.globalAlpha = 0.4 + Math.sin(e.f + t * 1.3) * 0.3;
      ctx.fillStyle = "#e8eeff"; ctx.beginPath(); ctx.arc(e.x, e.y, e.s, 0, 6.28); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (cfg.rayos) {
      const ry = cfg.rayos, cx = ry.x * W, cy = ry.y * H, L = Math.max(W, H) * 1.2;
      ctx.fillStyle = ry.color;
      for (let i = 0; i < ry.n; i++) {
        const a = (i / ry.n) * Math.PI * 2 + t * 0.03, ancho = 0.05 + (i % 3) * 0.02;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a - ancho) * L, cy + Math.sin(a - ancho) * L);
        ctx.lineTo(cx + Math.cos(a + ancho) * L, cy + Math.sin(a + ancho) * L);
        ctx.fill();
      }
    }
    for (const a of cfg.astros || []) {
      const x = a.x * W - raton.x * 6, y = a.y * H - raton.y * 4, rad = a.r * m;
      const g = ctx.createRadialGradient(x, y, rad * 0.5, x, y, rad * (a.brillo || 3));
      g.addColorStop(0, a.color); g.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.45; ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, rad * (a.brillo || 3), 0, 6.28); ctx.fill();
      ctx.globalAlpha = 1; ctx.fillStyle = a.color;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.28); ctx.fill();
    }
  }

  function dibujarOlas(c, t, dx) {
    const base = H * c.base;
    const g = ctx.createLinearGradient(0, base, 0, H);
    g.addColorStop(0, c.color); g.addColorStop(1, "#02140c");
    ctx.fillStyle = g; ctx.fillRect(0, base, W, H - base);
    ctx.strokeStyle = c.cresta; ctx.lineWidth = 1.2;
    for (let j = 0; j < 14; j++) {
      const k = j / 13, y = base + Math.pow(k, 1.7) * (H - base);
      const amp = 1 + k * 7, larg = 40 + k * 140;
      ctx.globalAlpha = 0.25 + k * 0.5;
      ctx.beginPath();
      for (let x = -MARGEN; x <= W + MARGEN; x += 8) {
        const yy = y + Math.sin((x + dx * (1 + k)) / larg + t * (0.6 + k * 0.6) + j) * amp;
        x === -MARGEN ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function dibujarBarco(c, t, dx) {
    const s = Math.min(W, H) / 700, x = c.x * W + dx, y = H * c.base + Math.sin(t * 1.2) * 3 * s, a = Math.sin(t * 0.9) * 0.04;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    ctx.fillStyle = c.color;
    ctx.beginPath(); ctx.moveTo(-70, -8); ctx.lineTo(70, -8); ctx.lineTo(50, 14); ctx.lineTo(-55, 14); ctx.closePath(); ctx.fill();
    ctx.fillRect(-3, -110, 4, 104); ctx.fillRect(28, -80, 3, 74);
    ctx.beginPath(); ctx.moveTo(1, -104); ctx.quadraticCurveTo(40, -70, 2, -24); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(31, -76); ctx.quadraticCurveTo(58, -50, 32, -22); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function dibujarCapas(t) {
    cfg.capas.forEach((c, i) => {
      const b = construidas[i];
      let dx = -raton.x * 40 * c.prof, dy = -raton.y * 12 * c.prof;
      if (c.tipo === "olas") return dibujarOlas(c, t, dx);
      if (c.tipo === "barco") return dibujarBarco(c, t, dx);
      if (c.mover) { // ciudad que avanza y da la vuelta
        const ciclo = W + b.ancho + MARGEN * 2;
        dx += ((t * c.mover + W * 0.45 + b.ancho) % ciclo) - b.ancho - MARGEN - W * c.desde;
      }
      ctx.save(); ctx.translate(dx, dy);
      ctx.fillStyle = c.color; ctx.fill(b.ruta);
      if (b.piezas) b.piezas.forEach((pz) => { if (pz.color) { ctx.fillStyle = pz.color; ctx.fill(pz.forma); } });
      if (b.piezas) { ctx.fillStyle = "rgba(20,5,30,0.35)"; b.piezas.forEach((pz) => ctx.fill(pz.forma)); }
      if (b.luces && c.luces) {
        ctx.fillStyle = c.luces;
        for (const l of b.luces) { ctx.globalAlpha = 0.55 + Math.sin(l.f + t * l.v) * 0.35; ctx.fillRect(l.x, l.y, 2.5, 3.5); }
      }
      if (b.glifos && c.glifos) {
        ctx.strokeStyle = c.glifos; ctx.lineWidth = 1.5;
        for (const gl of b.glifos) { // trazos geométricos inventados, no símbolos oficiales
          ctx.globalAlpha = 0.35 + Math.sin(gl.f + t * 0.8) * 0.3;
          ctx.strokeRect(gl.x - gl.s / 2, gl.y - gl.s / 2, gl.s, gl.s);
          ctx.beginPath(); ctx.arc(gl.x, gl.y, gl.s * 0.25, 0, 6.28); ctx.moveTo(gl.x - gl.s / 2, gl.y); ctx.lineTo(gl.x + gl.s / 2, gl.y); ctx.stroke();
        }
      }
      if (b.puntos && c.brillo) {
        for (const pt of b.puntos) {
          ctx.globalAlpha = 0.6 + Math.sin(pt.f + t) * 0.3;
          const g = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, 26);
          g.addColorStop(0, c.brillo); g.addColorStop(1, "transparent");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pt.x, pt.y, 26, 0, 6.28); ctx.fill();
        }
      }
      ctx.globalAlpha = 1; ctx.restore();
      // niebla entre capas
      (cfg.niebla || []).forEach((n) => {
        // la niebla se dibuja justo después de la última capa que queda detrás de ella
        let tras = 0;
        cfg.capas.forEach((cc, k) => { if (cc.base <= n.y + 0.03) tras = k; });
        if (i !== tras) return;
        const y = n.y * H + Math.sin(t * 0.3) * 6, a = n.alto * H;
        const g = ctx.createLinearGradient(0, y - a, 0, y + a);
        g.addColorStop(0, "transparent"); g.addColorStop(0.5, n.color); g.addColorStop(1, "transparent");
        ctx.fillStyle = g; ctx.fillRect(0, y - a, W, a * 2);
      });
    });
  }

  function dibujarParticulas(t) {
    for (const q of parts) {
      if (!quieto) {
        q.x += q.vx + (q.tipo === "ceniza" || q.tipo === "almas" ? Math.sin(t + q.f) * 0.3 : 0);
        q.y += q.vy;
        if (q.y > H + 20) { q.y = -20; q.x = Math.random() * W * 1.2; }
        if (q.y < -20) { q.y = H + 20; q.x = Math.random() * W; }
        if (q.x > W + 200) q.x = -200; if (q.x < -200) q.x = W + 200;
      }
      const px = q.x - raton.x * 20, py = q.y - raton.y * 8;
      ctx.fillStyle = q.color; ctx.strokeStyle = q.color;
      switch (q.tipo) {
        case "lluvia":
          ctx.globalAlpha = 1; ctx.lineWidth = 1; ctx.beginPath();
          ctx.moveTo(px, py); ctx.lineTo(px + q.vx * q.l / q.vy, py - q.l); ctx.stroke(); break;
        case "arena":
          ctx.globalAlpha = 0.5; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - q.l, py); ctx.stroke(); break;
        case "bruma": {
          const g = ctx.createRadialGradient(px, py, 0, px, py, q.s);
          g.addColorStop(0, q.color); g.addColorStop(1, "transparent");
          ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, q.s, 0, 6.28); ctx.fill(); break;
        }
        case "almas":
          ctx.globalAlpha = 0.12 + Math.sin(t * 0.7 + q.f) * 0.1;
          ctx.beginPath(); ctx.ellipse(px, py, q.s * 0.35, q.s, 0, 0, 6.28); ctx.fill(); break;
        default: {
          const brillo = q.tipo === "ceniza" ? 0.75 : 0.45 + Math.sin(t * 2 + q.f) * 0.4;
          ctx.globalAlpha = Math.max(0.05, brillo);
          ctx.beginPath(); ctx.arc(px, py, q.s, 0, 6.28); ctx.fill();
          if (q.tipo !== "ceniza") { ctx.globalAlpha *= 0.25; ctx.beginPath(); ctx.arc(px, py, q.s * 3, 0, 6.28); ctx.fill(); }
        }
      }
    }
    ctx.globalAlpha = 1;
  }

  function relampago(t) {
    if (!cfg.relampagos || quieto) return;
    if (!rayo && Math.random() < 0.004) {
      const x = W * (0.2 + Math.random() * 0.7), pts = [[x, 0]];
      let y = 0, xx = x;
      while (y < H * 0.62) { y += 12 + Math.random() * 30; xx += (Math.random() - 0.5) * 50; pts.push([xx, y]); }
      rayo = { pts, ini: t };
    }
    if (!rayo) return;
    const edad = t - rayo.ini;
    if (edad > 0.5) { rayo = null; return; }
    const a = edad < 0.08 || (edad > 0.16 && edad < 0.22) ? 1 : Math.max(0, 0.4 - edad);
    ctx.fillStyle = `rgba(220,240,255,${a * 0.25})`; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = `rgba(240,250,255,${a})`; ctx.lineWidth = 2;
    ctx.beginPath(); rayo.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  }

  function cuadro(ahora) {
    const t = (ahora - t0) / 1000;
    raton.x += (raton.tx - raton.x) * 0.05; raton.y += (raton.ty - raton.y) * 0.05;
    cielo(); dibujarAstros(t);
    dibujarCapas(t); relampago(t); dibujarParticulas(t);
    if (!quieto) anim = requestAnimationFrame(cuadro);
  }

  function alMover(e) {
    const p = e.touches ? e.touches[0] : e;
    raton.tx = (p.clientX / innerWidth - 0.5) * 2; raton.ty = (p.clientY / innerHeight - 0.5) * 2;
  }
  function alRedimensionar() { if (cfg) { preparar(); if (quieto) cuadro(performance.now()); } }

  return {
    iniciar(canvas, id) {
      this.detener();
      lienzo = canvas; ctx = canvas.getContext("2d"); cfg = PAISAJES[id];
      if (!cfg) return false;
      raton = { x: 0, y: 0, tx: 0, ty: 0 }; rayo = null; t0 = performance.now();
      preparar();
      addEventListener("pointermove", alMover); addEventListener("resize", alRedimensionar);
      anim = requestAnimationFrame(cuadro);
      return true;
    },
    detener() {
      cancelAnimationFrame(anim); anim = 0; cfg = null;
      removeEventListener("pointermove", alMover); removeEventListener("resize", alRedimensionar);
    },
    titulo(id) { return (PAISAJES[id] && PAISAJES[id].titulo) || ""; },
  };
})();
