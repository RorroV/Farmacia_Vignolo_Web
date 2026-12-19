# Desarrollo local

## Requisitos

- Node.js 24. En esta máquina está instalado con nvm como `v24.0.0`.
- npm, incluido con Node.
- El código está en `Farmacia_Vignolo_Web`.

Astro 7.5.2 es la versión fijada en `package.json`. El check y el build de este proyecto se corrieron con Node 24.

En Git Bash, para usar Node 24 en la sesión:

```bash
export PATH="/c/Users/I-MAG/AppData/Roaming/nvm/v24.0.0:$PATH"
node -v
```

Tiene que mostrar `v24.0.0`.

## Primera vez

Desde `Farmacia_Vignolo_Web`:

```bash
npm install
```

Eso instala Astro, React y las herramientas de check. `playwright` puede estar en `node_modules` por las auditorías locales; no forma parte de las dependencias declaradas en `package.json`.

## Levantar el sitio

```bash
npm run dev
```

Astro queda en `http://localhost:4321/` salvo que el puerto esté ocupado. En las revisiones recientes se usó:

```bash
npx astro dev --port 4322
```

Páginas para abrir:

- http://localhost:4322/
- http://localhost:4322/preparados/
- http://localhost:4322/laboratorio/
- http://localhost:4322/historia/
- http://localhost:4322/articulos/

El servidor de desarrollo vuelve a leer los JSON y vuelve a generar las páginas al guardar. Si cambia `src/content/sitio/datos.json` o un producto, alcanza con recargar el navegador.

En desarrollo, los botones de farmacias de turno abren el afiche que Astro encontró en `turnoUrl`. Si COLFAR no responde, abren la portada. El detalle está en [farmacias-de-turno.md](farmacias-de-turno.md).

## Comprobar y generar

```bash
npx astro check
npx astro build
npx astro preview
```

- `astro check` valida tipos y archivos `.astro`.
- `astro build` escribe el sitio en `dist/`.
- `astro preview` sirve `dist/` para ver el resultado del build.

`npm run check`, `npm run build` y `npm run preview` hacen lo mismo.

## Scripts auxiliares

| Comando | Qué hace |
| --- | --- |
| `npm run importar-catalogo` | Regenera `src/content/productos/` y las fotos desde `catalogo.json` |

Ese importador pisa los JSON de productos. Usarlo solo si se quiere reconstruir el catálogo desde el archivo viejo. El uso cotidiano está en [productos.md](productos.md).

En `scripts/` hay auditorías Playwright (`auditoria-*.mjs`, `verificar-fixes.mjs`). No forman parte del arranque del sitio.

## Qué no hace falta para trabajar en local

- No hay `.env` ni claves de API.
- No hay base de datos.
- No hace falta un backend propio.
- El estado abierto/cerrado se calcula en el navegador con la hora local y los horarios de `datos.json`.
