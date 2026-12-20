# Rendimiento, carga y SEO técnico

El sitio se mide con Lighthouse sobre el build de producción, en desktop, en mobile y en mobile con conexión lenta.

## Qué se prioriza al cargar

- Las fuentes Cinzel, Cinzel Decorative, Playfair Display, Alegreya y Plus Jakarta Sans se descargan en el build y se sirven desde el mismo sitio. Ya no dependen de Google Fonts en cada visita. Alegreya es la tipografía de lectura del diseño nuevo. Plus Jakarta Sans queda para menú, botones y formularios.
- La foto principal de cada página se precarga y se pide con `fetchpriority="high"`.
- En el inicio, el HTML y la precarga usan una versión más liviana de la foto de la vidriera, calidad 45. Cuando esa foto ya cargó, el script espera un momento y, si el navegador informa una conexión `4g` y no está activo el ahorro de datos, pide la versión nítida. Chrome y Android dan esa señal. Safari no: en iPhone la visita se queda con la foto liviana.
- El favicon es `public/favicon.png`, una versión chica del logo.
- Las fotos de tarjetas, galerías y logos se generan en varios anchos. El navegador elige el tamaño que necesita.
- La foto de la línea cosmética carga en diferido. Cuando la sección se acerca a la pantalla, si la conexión es buena, se pide el archivo completo del original.
- El menú móvil, los filtros y el modal son scripts chicos. No se descarga React para esas interacciones.

## SEO técnico

Cada página publica título, descripción, Open Graph y datos estructurados de farmacia. `public/robots.txt` permite el rastreo. Cada ficha de preparado publicado agrega JSON-LD `Product` y la miga de pan. No hay precio ni stock, así que el producto no incluye `offers`.

Los títulos de cada página están en `src/content/paginas/`, campo `tituloSeo`. Inicio queda en `Farmacia Vignolo | Farmacia magistral en Santa Fe`. Preparados, Laboratorio y Preguntas usan títulos más cortos para que entren mejor en el resultado de búsqueda.

El dominio público es `https://farmaciavignolo.com`. Está en `site` dentro de `astro.config.mjs`. Cada página publica canónica y `og:url` absolutas. El build genera `sitemap-index.xml`, y `robots.txt` lo apunta. Las copias de las URL `.html` viejas quedan fuera del sitemap.

`farmaciavignolo.com.ar` ya está comprado. La canónica sigue siendo `https://farmaciavignolo.com`. El `.com.ar` tiene que redirigir a esa dirección. Al 19 de diciembre de 2026 el `.com.ar` todavía no resuelve en DNS público.

Al 19 de diciembre de 2026 el dominio ya tiene DNS en Cloudflare, pero todavía no resuelve a una IP: falta apuntarlo al hosting y publicar el sitio.

## Cómo volver a medir

Con Node 24, desde `Farmacia_Vignolo_Web`:

```bash
npx astro build
npx astro preview --port 4321
```

Después se corre Lighthouse contra `http://localhost:4321/` y las páginas internas, en desktop, mobile y mobile con red lenta.
