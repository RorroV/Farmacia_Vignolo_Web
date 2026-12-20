# Estructura del proyecto

El sitio publicado es estático: Astro genera HTML, CSS, JavaScript e imágenes. No hay base de datos ni servidor de aplicación en producción.

## Raíz de `Farmacia_Vignolo_Web`

```
Farmacia_Vignolo_Web/
  astro.config.mjs          Configuración de Astro
  package.json              Scripts y dependencias
  tsconfig.json
  .pages.yml                Esquema para Pages CMS
  .github/workflows/        Rebuild mensual del afiche de turno
  .gitignore
  public/                   Archivos que se copian tal cual a dist/
  src/                      Código y contenido del sitio Astro
  scripts/                  Importación del catálogo y auditorías
  docs/                     Esta documentación
  dist/                     Salida del build (no se versiona)
  index.html                Sitio HTML anterior
  Preparados.html
  Historia.html
  Laboratorio.html
  Articulos.html
  catalogo.json             Catálogo del sitio anterior
  css/ js/ img/ varios/     Recursos del sitio anterior
```

Los HTML, `catalogo.json`, `css/`, `js/`, `img/` y `varios/` pertenecen al sitio anterior. El sitio actual no los usa para renderizar las páginas Astro. Siguen en el repositorio.

## `src/`

```
src/
  content.config.ts         Esquemas de las colecciones
  content/
    sitio/datos.json        Datos globales de la farmacia
    productos/*.json        Un archivo por preparado
    categorias/*.json       Categorías del catálogo
    paginas/*.json          Textos de cada página
    articulos/*.json        Artículos y preguntas
  pages/
    index.astro             Inicio          → /
    preparados/index.astro  Catálogo        → /preparados/
    preparados/resto.astro  Tarjetas que el catálogo pide al bajar (fragmento, sin indexar)
    preparados/[id].astro   Ficha           → /preparados/serum-hialuronico/
    lineas/[linea]/index.astro Página de línea → /lineas/cosmetica/ (una por categoría)
    laboratorio/index.astro Laboratorio     → /laboratorio/
    historia/index.astro    Historia        → /historia/
    articulos/index.astro   Preguntas       → /articulos/
    articulos/[nota]/index.astro Nota        → /articulos/formula-magistral/
    [tema]/index.astro      Páginas temáticas → /medicina-ortomolecular/, /fitoterapia/, /suplementos/, /flores-de-bach/, /homeopatia/, /dermocosmetica/
  layouts/
    LayoutHome.astro
    LayoutInterna.astro
  components/               Piezas Astro del diseño actual
  lib/                      Carga de contenido, horarios, WhatsApp, turno
  scripts/                  JavaScript de cliente: horario, menú, filtros y modal
  styles/estilos.css
  assets/
    productos/<id>/         Foto de tarjeta y ficha
    paginas/                Fotos de secciones
    marca/                  Logos
```

Astro usa `trailingSlash: 'always'`. Las rutas internas terminan en `/`.

Hay redirecciones desde las URL viejas:

- `/Preparados.html` → `/preparados/`
- `/Historia.html` → `/historia/`
- `/Laboratorio.html` → `/laboratorio/`
- `/Articulos.html` → `/articulos/`

`public/_redirects` repite esas reglas, más `/index.html` → `/`, para hosts que lean ese archivo.

## Colecciones de contenido

Definidas en `src/content.config.ts`.

| Colección | Carpeta | Uso |
| --- | --- | --- |
| `sitio` | `src/content/sitio/datos.json` | Nombre, horarios, teléfonos, WhatsApp, redes, URL de turno |
| `productos` | `src/content/productos/` | Catálogo. Solo se publican los que tienen `publicado: true` |
| `categorias` | `src/content/categorias/` | Filtros, nombres y páginas de línea |
| `paginas` | `src/content/paginas/` | Textos de inicio, preparados, laboratorio, historia y artículos |
| `articulos` | `src/content/articulos/` | Notas, cada una con su página |
| `temas` | `src/content/temas/` | Páginas temáticas: ortomolecular, fitoterapia, suplementos, flores, homeopatía y dermocosmética |

Hoy hay 71 productos y 9 categorías: cosmética, fitoterapia, magistrales, femenino, liposomales, suplementos, homeopatía, flores y dolor.

## Páginas y piezas vivas

Cada página Astro arma el mismo esqueleto:

1. `BarraSitio`: estado abierto/cerrado, horarios, dirección, teléfono fijo, enlace móvil “De turno” e Instagram. Al bajar, la cabecera queda fija solo con logo, menú y turnos.
2. `NavSitio`: menú y botón “Farmacias de turno”.
3. Contenido propio de la página.
4. `FooterSitio`.
5. `WhatsAppFlotante`.
6. Scripts de cliente según la página: menú móvil, filtros del catálogo y modal de ficha.
7. `src/scripts/sitio.ts`, que actualiza el estado de horario.

Piezas del diseño actual:

- `BarraSitio.astro`, `NavSitio.astro`, `FooterSitio.astro`, `WhatsAppFlotante.astro`
- `TarjetaInicio.astro`, `TarjetaPreparado.astro`, `EnlaceFicha.astro`, `ModalVerMas.astro`, `IconoLinea.astro`
- `Entrada.astro`: plantilla de lectura que comparten las guías (`[tema]`) y las notas (`articulos/[nota]`).
- `FotoHeroInicio.astro`: en escritorio usa la foto de la fachada del sitio anterior, a todo el ancho y con el degradé crema de izquierda a derecha. En el teléfono usa la foto de la vidriera. El HTML sale con la versión liviana y, si la conexión es buena, pide la nítida. En el teléfono la foto queda detrás del logo y el texto, con el degradé del rediseño. En esa vista el inicio sigue el HTML del rediseño: la barra de estado queda en una línea, las cifras y los chips de La Redonda se ocultan, y al final de la vitrina aparece el botón «Ver todo el catálogo». El mapa y los banners de redes quedan como estaban. El ancho del contenido y del pie sigue el contenedor del sitio anterior.
- `Aparecer.astro`: anima una pieza al entrar en pantalla. Recibe `delay` en milisegundos para escalonar ítems. En el inicio anima las secciones. En Envianos tu receta el fondo blanco queda fijo y se anima el contenido de las dos columnas. La vitrina aparece de una, como sección. También se escalonan las dos tarjetas de liposomales y fitoterapia, los chips de La Redonda y los banners de redes. El encabezado y el logo del hero se muestran sin animación de entrada. Si el sistema pide menos movimiento (`prefers-reduced-motion`), la pieza se muestra sin animación.

Quedan en `src/` componentes del diseño anterior (`TopBar`, `FooterHome`, `WhatsAppHome`, etc.). Las páginas actuales no los importan.

## Librerías

| Archivo | Responsabilidad |
| --- | --- |
| `src/lib/catalogo.ts` | Lee colecciones, ordena productos, arma el modal |
| `src/lib/whatsapp.ts` | Arma URL `https://wa.me/<numero>?text=...` |
| `src/lib/horarios.ts` | Calcula si la farmacia está abierta y el texto de horarios |
| `src/lib/turno.ts` | En el build busca en COLFAR el afiche de farmacias de turno |

## Scripts de cliente

| Archivo | Qué hace en el navegador |
| --- | --- |
| `src/scripts/filtros-catalogo.ts` | Filtra el catálogo por categoría y búsqueda, y suma tarjetas al bajar |
| `src/scripts/indice-entrada.ts` | Marca en el índice la parte que se está leyendo. En el teléfono lo pliega |
| `src/scripts/modal-ver-mas.ts` | Abre la ficha y completa el enlace de WhatsApp del preparado |
| `src/scripts/nav-movil.ts` | Abre y cierra el menú en pantallas chicas |
| `src/scripts/sitio.ts` | Actualiza abierto/cerrado |
| `src/scripts/aparecer.ts` | Muestra las piezas con `data-aparecer` al entrar en pantalla. Con `prefers-reduced-motion` las deja visibles desde el inicio |
| Script en `FotoHeroInicio.astro` | En el inicio, pide la foto nítida si la conexión es `4g` |
| `src/scripts/foto-cosmetica.ts` | Pide la foto completa de cosmética cuando la sección se acerca |

El HTML de las tarjetas ya sale generado. Esos scripts solo agregan interacción. No hace falta React en el navegador.

## Flujo de datos

```
JSON de contenido
    → colecciones Astro (esquema Zod)
    → páginas .astro
    → HTML estático en dist/
    → el navegador ejecuta los scripts de horario, menú, filtros y modal
```

Los productos, textos, teléfonos y horarios visibles salen de JSON. El diseño y el orden interno del catálogo salen del código.
