/*
  DATOS DEL ATLAS
  ---------------
  Aquí vive todo el contenido. Para agregar o corregir algo, edita este archivo.

  Filtro de spoilers: cada elemento lleva "req", que dice qué hay que haber leído
  para verlo. Ejemplo: req: { sa: 2 } = haber leído hasta el libro 2 de El archivo
  de las tormentas. req: {} = sin spoilers, siempre visible.

  Imágenes: en cada personaje, "imagen" es la ruta a un archivo dentro de
  public/img (ej. "img/personajes/kaladin.jpg"), "credito" el nombre del artista
  y "enlace" la página original de la obra (opcional).
  Usa SOLO fan art con permiso escrito del artista. Si no hay imagen, se muestra
  un medallón con la inicial. Al hacer clic en el nombre se abre la imagen grande.

  Las 5 imágenes actuales (Kaladin, Shallan, Vin, Kelsier, Siri) son retratos de
  PRUEBA dibujados para el proyecto: reemplázalos por fan art con permiso.
*/

export const SAGAS = [
  { id: "ela",    nombre: "Elantris", libros: ["Elantris"] },
  { id: "mb1",    nombre: "Nacidos de la Bruma (primera era)", libros: ["El imperio final", "El Pozo de la Ascensión", "El Héroe de las Eras"] },
  { id: "war",    nombre: "El aliento de los dioses", libros: ["El aliento de los dioses"] },
  { id: "sa",     nombre: "El archivo de las tormentas", libros: ["El camino de los reyes", "Palabras radiantes", "Juramentada", "El ritmo de la guerra", "Viento y verdad"] },
  { id: "mb2",    nombre: "Nacidos de la Bruma (segunda era)", libros: ["Aleación de ley", "Sombras de identidad", "Brazales de duelo", "El metal perdido"] },
  { id: "tress",  nombre: "Trenza del mar Esmeralda", libros: ["Trenza del mar Esmeralda"] },
  { id: "yumi",   nombre: "Yumi y el pintor de pesadillas", libros: ["Yumi y el pintor de pesadillas"] },
  { id: "sunlit", nombre: "El hombre iluminado", libros: ["El hombre iluminado"] },
];

export const PLANETAS = [
  {
    id: "yolen",
    nombre: "Yolen",
    sistema: "El origen",
    lema: "Donde todo comenzó… y se rompió.",
    colores: ["#fff6d6", "#c9a24a", "#4a3410"],
    tam: 46, x: 50, y: 50,
    shards: "Adonalsium (antes de ser destrozado)",
    magia: "Poco conocida",
    sagas: "Aún no tiene libros publicados",
    lugares: [
      { nombre: "El lugar de la Fragmentación", texto: "Según la tradición de los fans, aquí Adonalsium fue dividido en dieciséis fragmentos, los Shards, que luego se esparcieron por el cosmos.", req: {} },
    ],
    personajes: [
      { nombre: "Hoid", rol: "Viajero entre mundos", texto: "Narrador, bufón y testigo de casi todo. Aparece, a veces de incógnito, en la mayoría de los libros.", hechos: [], req: {} },
    ],
  },
  {
    id: "roshar",
    nombre: "Roshar",
    sistema: "Sistema rosharino",
    lema: "Un mundo azotado por altas tormentas.",
    colores: ["#d7f3ff", "#4fa3c7", "#123247"],
    tam: 78, x: 74, y: 30,
    shards: "Honor, Cultivación (y la llegada de Odio)",
    magia: "Potenciación: luz tormentosa y vínculos con spren",
    sagas: "El archivo de las tormentas",
    lugares: [
      { nombre: "Las Llanuras Quebradas", texto: "Mesetas separadas por abismos profundos. Escenario de una larga guerra y de la caza de corazones de gema.", req: { sa: 1 } },
      { nombre: "Kharbranth", texto: "Ciudad-hospital famosa por su gran biblioteca, el Palaneo. Allí Shallan busca a la erudita Jasnah.", req: { sa: 1 } },
      { nombre: "Urithiru", texto: "La antigua ciudad-torre de los Caballeros Radiantes, perdida durante siglos.", req: { sa: 2 } },
      { nombre: "Shadesmar", texto: "El reflejo de Roshar en el Reino Cognitivo: un mar de cuentas de cristal bajo un cielo negro.", req: { sa: 2 } },
      { nombre: "Kholinar", texto: "Capital de Alezkar. Su asedio es uno de los episodios más duros de la saga.", req: { sa: 3 } },
    ],
    personajes: [
      { nombre: "Kaladin", rol: "Soldado y cirujano", texto: "Hijo de un cirujano que acabó como esclavo cargando puentes en las Llanuras Quebradas.", req: { sa: 1 },
        imagen: "img/personajes/kaladin.svg", credito: "Retrato de prueba (Constelación)",
        hechos: [
          { texto: "Convierte al Puente Cuatro en una verdadera familia de hermanos de armas.", req: { sa: 1 } },
          { texto: "Su vínculo con Syl lo convierte en Corredor del Viento.", req: { sa: 2 } },
        ] },
      { nombre: "Shallan Davar", rol: "Artista y erudita", texto: "Joven noble de Jah Keved que se convierte en pupila de Jasnah Kholin con un plan secreto.", req: { sa: 1 },
        imagen: "img/personajes/shallan.svg", credito: "Retrato de prueba (Constelación)",
        hechos: [
          { texto: "Es Tejedora de Luz y da vida a identidades que ella misma dibuja.", req: { sa: 2 } },
        ] },
      { nombre: "Dalinar Kholin", rol: "Alto príncipe", texto: "Guerrero legendario de Alezkar perseguido por visiones durante las altas tormentas.", req: { sa: 1 },
        hechos: [
          { texto: "Se convierte en Forjador de Vínculos y une a los reinos contra la amenaza que llega.", req: { sa: 3 } },
        ] },
      { nombre: "Jasnah Kholin", rol: "Erudita", texto: "Princesa brillante y escéptica, maestra de Shallan.", req: { sa: 1 }, hechos: [] },
      { nombre: "Szeth", rol: "El Asesino de Blanco", texto: "Un hombre obligado a obedecer a quien posea su Piedra Juramentada.", req: { sa: 1 }, hechos: [] },
      { nombre: "Hoid", rol: "Sagaz, el bufón del rey", texto: "En Roshar lo conocen como Sagaz: lengua afilada y muchos más secretos de los que admite.", req: { sa: 1 }, hechos: [] },
    ],
  },
  {
    id: "scadrial",
    nombre: "Scadrial",
    sistema: "Sistema scadriano",
    lema: "Ceniza que cae, bruma que esconde.",
    colores: ["#f2e6d8", "#9a7b63", "#2a1d17"],
    tam: 70, x: 25, y: 30,
    shards: "Conservación y Ruina (luego Armonía)",
    magia: "Alomancia, feruquimia y hemalurgia",
    sagas: "Nacidos de la Bruma (primera y segunda era)",
    lugares: [
      { nombre: "Luthadel", texto: "Capital del Imperio Final, gobernada durante mil años por el lord Legislador.", req: { mb1: 1 } },
      { nombre: "Los Pozos de Hathsin", texto: "Minas de las que casi nadie sale con vida. Allí Kelsier se rompió… y despertó.", req: { mb1: 1 } },
      { nombre: "El Pozo de la Ascensión", texto: "Un lugar de poder cuya leyenda resulta mucho más peligrosa de lo que nadie creía.", req: { mb1: 2 } },
      { nombre: "Elendel", texto: "Ciudad de la segunda era: rascacielos, ferrocarriles y alomancia en plena revolución industrial.", req: { mb2: 1 } },
    ],
    personajes: [
      { nombre: "Vin", rol: "Nacida de la Bruma", texto: "Ladrona callejera que descubre que puede quemar todos los metales.", req: { mb1: 1 },
        imagen: "img/personajes/vin.svg", credito: "Retrato de prueba (Constelación)",
        hechos: [
          { texto: "Derrota al lord Legislador.", req: { mb1: 1 } },
        ] },
      { nombre: "Kelsier", rol: "El Superviviente", texto: "Líder carismático de una banda de ladrones que planea derrocar un imperio.", req: { mb1: 1 },
        imagen: "img/personajes/kelsier.svg", credito: "Retrato de prueba (Constelación)",
        hechos: [
          { texto: "Su muerte se convierte en el símbolo de la rebelión.", req: { mb1: 1 } },
        ] },
      { nombre: "Elend Venture", rol: "Noble idealista", texto: "Heredero de una gran casa que sueña con un gobierno más justo.", req: { mb1: 1 }, hechos: [] },
      { nombre: "Sazed", rol: "Guardador terrisano", texto: "Erudito que almacena el conocimiento de religiones perdidas.", req: { mb1: 1 },
        hechos: [
          { texto: "Toma los poderes de Conservación y Ruina y se convierte en Armonía.", req: { mb1: 3 } },
        ] },
      { nombre: "Waxillium Ladrian", rol: "Agente de la ley", texto: "Justiciero de los Áridos que vuelve a la ciudad para asumir su casa noble.", req: { mb2: 1 }, hechos: [] },
      { nombre: "Wayne", rol: "Compañero de Wax", texto: "Maestro de disfraces y acentos, y de los peores chistes de la segunda era.", req: { mb2: 1 }, hechos: [] },
    ],
  },
  {
    id: "nalthis",
    nombre: "Nalthis",
    sistema: "Sistema nalthiano",
    lema: "Color, Aliento y dioses que regresan.",
    colores: ["#ffe1f2", "#d04fa0", "#3a0f3a"],
    tam: 58, x: 18, y: 68,
    shards: "Dotación",
    magia: "Despertar: el Aliento da vida a los objetos usando el color",
    sagas: "El aliento de los dioses",
    lugares: [
      { nombre: "T'Telir", texto: "Capital de Hallandren: llena de color, templos y dioses Retornados.", req: { war: 1 } },
      { nombre: "La Corte de los Dioses", texto: "El recinto donde viven los Retornados y el Rey Dios.", req: { war: 1 } },
      { nombre: "Idris", texto: "Reino montañoso y austero, rival de Hallandren.", req: { war: 1 } },
    ],
    personajes: [
      { nombre: "Siri", rol: "Princesa de Idris", texto: "Rebelde e impulsiva, es enviada a casarse con el temido Rey Dios.", req: { war: 1 }, hechos: [],
        imagen: "img/personajes/siri.svg", credito: "Retrato de prueba (Constelación)" },
      { nombre: "Vivenna", rol: "Princesa de Idris", texto: "Educada toda su vida para un destino que se le escapa de las manos.", req: { war: 1 }, hechos: [] },
      { nombre: "Vasher", rol: "Despertador", texto: "Hombre huraño que viaja con una espada que habla… y que da miedo.", req: { war: 1 },
        hechos: [
          { texto: "Más adelante aparece en otro mundo con otro nombre.", req: { war: 1, sa: 2 } },
        ] },
      { nombre: "Susebron", rol: "El Rey Dios", texto: "Soberano de Hallandren, rodeado de misterio y silencio.", req: { war: 1 }, hechos: [] },
    ],
  },
  {
    id: "sel",
    nombre: "Sel",
    sistema: "Sistema selish",
    lema: "Una ciudad de dioses que cayó en un día.",
    colores: ["#eef3ff", "#8aa0e0", "#1e2550"],
    tam: 54, x: 38, y: 78,
    shards: "Devoción y Dominio (ambos destrozados)",
    magia: "AonDor y otras artes ligadas a la tierra",
    sagas: "Elantris",
    lugares: [
      { nombre: "Elantris", texto: "La ciudad de los dioses, hoy en ruinas y llena de seres que no pueden morir.", req: { ela: 1 } },
      { nombre: "Kae", texto: "La ciudad que creció a la sombra de Elantris.", req: { ela: 1 } },
    ],
    personajes: [
      { nombre: "Raoden", rol: "Príncipe de Arelon", texto: "Despierta un día afectado por la Shaod y es arrojado a Elantris.", req: { ela: 1 }, hechos: [] },
      { nombre: "Sarene", rol: "Princesa de Teod", texto: "Llega para casarse y descubre que su prometido ha 'muerto'.", req: { ela: 1 }, hechos: [] },
      { nombre: "Hrathen", rol: "Gyorn de Fjorden", texto: "Sacerdote con la misión de convertir a todo un reino en tres meses.", req: { ela: 1 }, hechos: [] },
    ],
  },
  {
    id: "taldain",
    nombre: "Taldain",
    sistema: "Sistema taldaino",
    lema: "Un mundo partido entre el día eterno y la noche.",
    colores: ["#fff3cf", "#e0b052", "#3b2a0a"],
    tam: 48, x: 62, y: 82,
    shards: "Autonomía",
    magia: "Dominio de la arena",
    sagas: "Arena Blanca (novela gráfica)",
    lugares: [
      { nombre: "La Cara Diurna", texto: "Desierto de arena blanca bajo un sol que nunca se pone.", req: {} },
    ],
    personajes: [
      { nombre: "Kenton", rol: "Maestro de arena", texto: "El aprendiz que nadie toma en serio y que debe salvar a su orden.", req: {}, hechos: [] },
    ],
  },
  {
    id: "threnody",
    nombre: "Threnody",
    sistema: "Sistema de Threnody",
    lema: "Bosques donde no se debe hacer ruido.",
    colores: ["#e6e6e6", "#6f7a70", "#141a16"],
    tam: 40, x: 87, y: 62,
    shards: "Escenario de un choque entre Odio y Ambición",
    magia: "Sombras peligrosas, plata como protección",
    sagas: "Sombras por silencio en los bosques del infierno (novela corta)",
    lugares: [
      { nombre: "Los Bosques", texto: "Un bosque donde encender fuego o correr puede despertar a las sombras.", req: {} },
    ],
    personajes: [
      { nombre: "Silence Montane", rol: "Posadera y cazarrecompensas", texto: "Mantiene a su familia con un oficio que nadie debe conocer.", req: {}, hechos: [] },
    ],
  },
  {
    id: "lumar",
    nombre: "Lumar",
    sistema: "Sistema lumarano",
    lema: "Mares de esporas bajo lunas de colores.",
    colores: ["#dcffe8", "#2fae6b", "#0c2e1c"],
    tam: 50, x: 82, y: 82,
    shards: "Sus doce lunas dejan caer las esporas",
    magia: "Esporas que reaccionan al agua",
    sagas: "Trenza del mar Esmeralda",
    lugares: [
      { nombre: "El mar Esmeralda", texto: "Un océano de esporas verdes que pueden convertirse en enredaderas al contacto con el agua.", req: { tress: 1 } },
      { nombre: "El mar Carmesí", texto: "El más peligroso de los mares, gobernado por la Hechicera.", req: { tress: 1 } },
    ],
    personajes: [
      { nombre: "Trenza (Tress)", rol: "Colecciona tazas", texto: "Una joven común que cruza mares imposibles para rescatar a quien ama.", req: { tress: 1 }, hechos: [] },
      { nombre: "Charlie", rol: "Príncipe", texto: "Hijo del duque y amigo de Trenza; desaparece en un viaje.", req: { tress: 1 }, hechos: [] },
    ],
  },
  {
    id: "komashi",
    nombre: "Komashi",
    sistema: "Sistema komashi",
    lema: "Piedras que se apilan y pesadillas que se pintan.",
    colores: ["#fff0e0", "#e2894f", "#3d1a0a"],
    tam: 44, x: 8, y: 45,
    shards: "Por descubrir",
    magia: "Invocación de espíritus y pintura de pesadillas",
    sagas: "Yumi y el pintor de pesadillas",
    lugares: [
      { nombre: "Kilahito", texto: "Una ciudad envuelta en oscuridad donde los pintores combaten pesadillas.", req: { yumi: 1 } },
    ],
    personajes: [
      { nombre: "Yumi", rol: "Yoki-hijo", texto: "Joven educada para invocar a los espíritus apilando piedras.", req: { yumi: 1 }, hechos: [] },
      { nombre: "Nikaro", rol: "Pintor", texto: "Pinta para atrapar pesadillas en una ciudad que ha olvidado la luz.", req: { yumi: 1 }, hechos: [] },
    ],
  },
  {
    id: "canticle",
    nombre: "Canticle",
    sistema: "Sistema de Canticle",
    lema: "Correr para no arder.",
    colores: ["#fff7cc", "#f0a020", "#4a1500"],
    tam: 42, x: 92, y: 20,
    shards: "Por descubrir",
    magia: "Un sol que mata al amanecer",
    sagas: "El hombre iluminado",
    lugares: [
      { nombre: "Las ciudades en movimiento", texto: "Ciudades que viajan sin parar para mantenerse en la sombra del amanecer.", req: { sunlit: 1 } },
    ],
    personajes: [
      { nombre: "Nómada", rol: "Viajero perseguido", texto: "Salta de mundo en mundo huyendo de quienes lo cazan.", req: { sunlit: 1 },
        hechos: [
          { texto: "Su verdadera identidad es la de un personaje de Roshar.", req: { sunlit: 1, sa: 4 } },
        ] },
    ],
  },
];

/* Mundos donde aparece Hoid (para la "Ruta de Hoid") */
export const RUTA_HOID =["yolen", "sel", "nalthis", "komashi", "scadrial", "roshar", "lumar", "taldain"];
