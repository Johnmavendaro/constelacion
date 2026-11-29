# Constelación (versión React)

Atlas de fans del universo de Brandon Sanderson. Proyecto de fans, no oficial y sin ánimo de lucro.
Hecho con **React 19** y **Vite**.

## Cómo abrirlo (Windows)

Necesitas Node.js (ya instalado). En PowerShell, dentro de esta carpeta:

```powershell
npm install     # solo la primera vez
npm run dev     # abre http://localhost:5173 y se recarga al guardar
```

Para publicar: `npm run build` genera la carpeta `dist/` lista para subir a cualquier hosting estático.

## Estructura

```
constelacion-react/
├── index.html                 Página base (React se monta en #raiz)
├── public/img/personajes/     Imágenes de personajes
├── src/
│   ├── main.jsx               Punto de entrada
│   ├── App.jsx                Estado general: paisaje, panel, modales, teclado
│   ├── data.js                TODO el contenido: planetas, lugares, personajes, sagas
│   ├── paisajes.js            Paisajes animados dibujados con código
│   ├── utilidades.js          Lecturas (spoilers), colores, etc.
│   ├── styles.css             Estilos
│   └── components/
│       ├── Estrellas.jsx      Fondo de estrellas
│       ├── Cosmos.jsx         Mapa de planetas y Ruta de Hoid
│       ├── Paisaje.jsx        Vista a pantalla completa al tocar un planeta
│       ├── Panel.jsx          Lugares y personajes (con filtro de spoilers)
│       └── Modales.jsx        Mis lecturas, Acerca de y visor de imagen
```

## Imágenes de personajes

Al hacer clic en el **nombre** (o en el retrato) de un personaje con imagen, se abre en grande.
Para agregar una: guarda el archivo en `public/img/personajes/` y en `src/data.js` agrega al personaje:

```js
imagen: "img/personajes/kaladin.jpg",
credito: "Nombre del artista",
enlace: "https://pagina-original-de-la-obra",   // opcional
```

Las 5 imágenes actuales (Kaladin, Shallan, Vin, Kelsier y Siri) son **retratos de prueba** hechos para el proyecto. Reemplázalos por fan art.

## Reglas para las imágenes

- No uses arte oficial (mapas, símbolos o portadas).
- Usa fan art solo con permiso del artista y con su crédito visible.
- Pinterest casi nunca es la fuente original: busca al artista (ArtStation, DeviantArt, Instagram, Tumblr), pídele permiso y enlaza su página.
