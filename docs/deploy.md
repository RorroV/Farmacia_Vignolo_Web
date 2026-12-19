# Arquitectura de deploy

## Tipo de sitio

`astro.config.mjs` fija `output: 'static'`. El resultado de `astro build` es una carpeta `dist/` con HTML, CSS, JS e imágenes. Cualquier hosting de archivos estáticos puede servirla.

En producción no corre Node ni Astro en un servidor propio. El navegador recibe HTML, CSS, imágenes y scripts chicos de interacción.

```
Contenido y código
        │
        ▼
  astro build   ← Node, en la máquina o en el CI del hosting
        │
        ▼
      dist/
        │
        ▼
  hosting estático  →  navegador del visitante
```

## Qué entra en `dist/`

- `index.html`, `preparados/index.html`, `laboratorio/index.html`, `historia/index.html`, `articulos/index.html`
- Una ficha por preparado publicado, por ejemplo `preparados/serum-hialuronico/index.html`
- Las páginas temáticas
- Copias de las redirecciones viejas (`Preparados.html/`, etc.)
- `_astro/` con CSS, JS e imágenes optimizadas
- Archivos de `public/`: `logo.png`, `favicon.png`, `img/`, `_redirects`, `robots.txt`
- `sitemap-index.xml` y `sitemap-0.xml`, armados en el build con `https://farmaciavignolo.com`
- Fuentes autoalojadas que Astro descarga en el build

`.gitignore` deja fuera `dist/`, `node_modules/` y `.astro/`. El hosting tiene que construir o recibir `dist/` en cada publicación.

## Repositorio

- Remoto: `https://github.com/RorroV/Farmacia_Vignolo_Web.git`
- Rama de trabajo: `master`

Hay un workflow de GitHub Actions, `.github/workflows/rebuild-turno.yml`, que reconstruye el sitio los días 1, 3, 8 y 15 de cada mes para actualizar el afiche de farmacias de turno. No hay `wrangler.toml`, ni configuración de Netlify o Vercel. El deploy concreto depende del hosting que se conecte a `master`.

## Encaje con un hosting estático

Un hosting típico para este proyecto:

1. Toma el código de `master`.
2. Instala dependencias con Node 24.
3. Ejecuta `npm run build`.
4. Publica `dist/`.

`public/_redirects` usa el formato de Cloudflare Pages y Netlify:

```
/index.html / 301
/Preparados.html /preparados/ 301
/Historia.html /historia/ 301
/Laboratorio.html /laboratorio/ 301
/Articulos.html /articulos/ 301
```

Astro ya genera esas redirecciones en el build. El archivo de `public/` cubre hosts que lean `_redirects`.

## Qué se resuelve en el build y qué en el navegador

| Momento | Qué ocurre |
| --- | --- |
| Build | Se leen los JSON, se optimizan imágenes, se arma cada HTML |
| Build | Se pide la portada de COLFAR y se escribe en los botones la URL del afiche del mes |
| Navegador | Se calcula si la farmacia está abierta, con los horarios embebidos en la página |
| Navegador | Filtros del catálogo, modal de ficha, menú móvil |
| Navegador | Los botones de WhatsApp y de turno son enlaces normales |

Los botones de farmacias de turno abren la URL del PDF que el build encontró en COLFAR. Los días 1, 3, 8 y 15 el workflow vuelve a construir para tomar el afiche nuevo. Ver [farmacias-de-turno.md](farmacias-de-turno.md).

El estado abierto/cerrado sí cambia solo, porque el sitio es estático y ese cálculo vive en el cliente. Cada 60 segundos `src/scripts/sitio.ts` vuelve a evaluar el horario.

## Publicar un cambio de contenido

1. Editar los JSON o las imágenes.
2. Probar en local con `npm run dev`.
3. Correr `npx astro check` y `npx astro build`.
4. Subir el commit a `master`.
5. El hosting vuelve a construir y publica el `dist/` nuevo.

Hasta que ese build no se publique, el sitio en línea sigue mostrando el HTML anterior.

## Pages CMS

`.pages.yml` describe colecciones y campos para Pages CMS. Esa herramienta edita archivos del repositorio. El sitio se actualiza cuando esos cambios llegan a `master` y se vuelve a construir.

El esquema de `.pages.yml` está atrasado respecto de `src/content.config.ts`: todavía menciona `horariosBarra` y no lista todos los campos actuales de `datos.json` (`zonaHoraria`, `horarios`, `whatsappVisible`, `telefonoTel`, `turnoUrl`, `mapsEmbed`, `recetaWhatsappTexto`, `farmaceutica`). Para editar datos del sitio, la fuente válida es `src/content/sitio/datos.json` y el esquema de `content.config.ts`.
