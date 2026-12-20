# Qué se puede actualizar

Casi todo el texto visible y los datos de contacto se cambian en JSON. El diseño, las rutas y parte del orden del catálogo están en código.

## Datos globales: `src/content/sitio/datos.json`

Este archivo alimenta barra, contacto, pie, WhatsApp y farmacias de turno.

| Campo | Qué cambia |
| --- | --- |
| `nombre` | Nombre de la farmacia |
| `slogan` | Bajada de marca |
| `zonaHoraria` | Zona usada para abierto/cerrado |
| `horarios` | Franjas por día. El texto de la barra y el estado abierto/cerrado salen de acá |
| `direccionCorta` | Dirección de la barra y del pie |
| `direccionLarga` | Dirección de la sección contacto |
| `mapsUrl` | Enlace “Cómo llegar” |
| `mapsEmbed` | Iframe del mapa |
| `telefonoVisible` | Teléfono fijo como se lee |
| `telefonoTel` | Teléfono fijo del enlace `tel:` |
| `whatsappVisible` | WhatsApp como se lee |
| `whatsappNumero` | Número de todos los enlaces `wa.me` |
| `turnoUrl` | Portada de COLFAR desde la que el build busca el afiche de farmacias de turno |
| `email` | Correo |
| `instagram` | Instagram |
| `facebookHome` | Facebook del pie |
| `facebookInternas` | Facebook alternativo, guardado en el JSON |
| `matricula` | Texto de matrícula del pie |
| `farmaceutica` | Nombre de la dirección técnica |
| `recetaWhatsappTexto` | Mensaje de los botones de enviar receta |

Si se cambia `whatsappNumero`, cambian a la vez Consultar, el botón flotante, el pie, contacto y los envíos de receta.

Si se cambia `horarios`, cambian el texto de la barra, el recuadro de horarios de inicio y el cálculo de “Abierto ahora” / “Cerrado ahora”.

## Textos de páginas: `src/content/paginas/`

| Archivo | Página |
| --- | --- |
| `home.json` | Inicio: hero, métricas, receta, buscador, listas de productos, barrio, video, pie |
| `preparados.json` | Catálogo: títulos, buscador, vacío, banner de receta, WhatsApp flotante |
| `laboratorio.json` | Laboratorio: secciones, pilares, galería, consulta profesional |
| `historia.json` | Historia: textos, valores, banner |
| `articulos.json` | Preguntas: intro, títulos de notas y guías, FAQ y botones de contacto |

Campos habituales en todas: `tituloSeo`, `descripcionSeo`, `keywordsSeo`.

En `home.json` también se editan:

- `abiertoEtiqueta`, `cerradoEtiqueta` y `cerradoEtiquetaReceta` (esta última, solo en el aviso de Envianos tu receta)
- `idsCosmetica`, `idsVitrina`, `idsFito`
- `footerEspecialidades`, `footerCopy`, `footerAviso`, `footerSlogan`
- `youtubeId` del video

`home.json` todavía tiene `turnoUrl` apuntando a El Litoral. Las páginas actuales no usan ese campo. El enlace vigente es `turnoUrl` de `datos.json`.

Algunos textos de laboratorio, historia y FAQ están en HTML (`s1p1Html`, `respuestaHtml`). Hay que conservar etiquetas válidas.

## Páginas temáticas: `src/content/temas/`

Cada archivo es una guía con URL propia, por ejemplo `/fitoterapia/`. Ahí están el título SEO, el `h1`, los párrafos y la lista de lo que se prepara. El índice lateral, el tiempo de lectura, los preparados relacionados y la guía siguiente se arman solos. Las guías se enlazan desde el pie, dentro del ítem **Temas**, desde `/articulos/` y desde la página de su línea.

Los preparados relacionados salen de la categoría que tiene esa guía en su campo `guia` (ver [productos.md](productos.md)).

## Artículos: `src/content/articulos/`

Cada nota es una página en `/articulos/<id>/`. Tiene título, descripción (es la bajada), imagen, badge, `whatsappTexto`, `orden` y además:

| Campo | Uso |
| --- | --- |
| `linea` | Slug de la categoría de la que salen los preparados relacionados |
| `secciones` | Cuerpo de la nota: lista de `titulo` y `parrafos` |
| `borrador` | Con `true` la nota se puede abrir, pero lleva `noindex`, queda fuera del sitemap y no muestra tiempo de lectura |

**Pendiente:** las cuatro notas tienen el cuerpo en lorem ipsum y `borrador: true`. Al cargar el texto definitivo hay que pasar `borrador` a `false`.

## Productos y categorías

Ver [productos.md](productos.md).

## Imágenes

| Carpeta | Contenido |
| --- | --- |
| `src/assets/productos/<id>/` | Tarjeta y ficha de cada preparado |
| `src/assets/paginas/` | Fotos de inicio, laboratorio e historia |
| `src/assets/marca/` | Logos |
| `public/logo.png` | Favicon |
| `public/img/` | Algunas fotos públicas del sitio |

Las fotos de `src/assets/` pasan por `astro:assets`. Las de `public/` se copian sin procesar.

Varias fotos de laboratorio e historia están fijadas en el `.astro` de cada página (`lab.jpg`, `frente-noche.jpg`, etc.). Cambiar el archivo con el mismo nombre actualiza la imagen. Cambiar el nombre del archivo exige editar la página.

## Qué pide cambio de código

- Colores, tipografías y medidas: `src/styles/estilos.css`
- Orden del catálogo: `ordenCatalogo` en `src/lib/catalogo.ts`
- Texto modelo de consulta de un preparado: `src/lib/whatsapp.ts`
- Estructura de una sección, menú o pie
- Rutas y redirecciones: `astro.config.mjs` y `public/_redirects`
- Esquema de validación: `src/content.config.ts`

## Pages CMS

`.pages.yml` permite editar productos, categorías, artículos, datos del sitio y páginas desde Pages CMS. El archivo está incompleto respecto del esquema actual. Antes de usarlo para datos del sitio, conviene alinearlo con `content.config.ts` y `datos.json`.

## Después de editar

1. Revisar en local.
2. `npx astro check` y `npx astro build`.
3. Publicar. El detalle está en [deploy.md](deploy.md).
