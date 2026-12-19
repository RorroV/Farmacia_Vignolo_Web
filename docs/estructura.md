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
    laboratorio/index.astro Laboratorio     → /laboratorio/
    historia/index.astro    Historia        → /historia/
    articulos/index.astro   Preguntas       → /articulos/
  layouts/
    LayoutHome.astro
    LayoutInterna.astro
  components/               Piezas Astro del diseño actual
  islands/                  Islas React: filtros, modal, menú móvil
  lib/                      Carga de contenido, horarios, WhatsApp, turno
  scripts/                  JavaScript de cliente: estado abierto/cerrado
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
| `categorias` | `src/content/categorias/` | Filtros y nombres de línea |
| `paginas` | `src/content/paginas/` | Textos de inicio, preparados, laboratorio, historia y artículos |
| `articulos` | `src/content/articulos/` | Notas de la página de preguntas |

Hoy hay 71 productos y 9 categorías: cosmética, fitoterapia, magistrales, femenino, liposomales, suplementos, homeopatía, flores y dolor.

## Páginas y piezas vivas

Cada página Astro arma el mismo esqueleto:

1. `BarraSitio`: estado abierto/cerrado, horarios, dirección, teléfono fijo, enlace móvil “De turno”.
2. `NavSitio`: menú y botón “Farmacias de turno”.
3. Contenido propio de la página.
4. `FooterSitio`.
5. `WhatsAppFlotante`.
6. Islas React según la página: `MobileNav`, `CatalogFilters`, `VerMasModal`.
7. `src/scripts/sitio.ts`, que actualiza el estado de horario.

Piezas del diseño actual:

- `BarraSitio.astro`, `NavSitio.astro`, `FooterSitio.astro`, `WhatsAppFlotante.astro`
- `TarjetaInicio.astro`, `TarjetaPreparado.astro`, `ModalVerMas.astro`, `IconoLinea.astro`

Quedan en `src/` componentes del diseño anterior (`TopBar`, `FooterHome`, `WhatsAppHome`, etc.). Las páginas actuales no los importan.

## Librerías

| Archivo | Responsabilidad |
| --- | --- |
| `src/lib/catalogo.ts` | Lee colecciones, ordena productos, arma el modal |
| `src/lib/whatsapp.ts` | Arma URL `https://wa.me/<numero>?text=...` |
| `src/lib/horarios.ts` | Calcula si la farmacia está abierta y el texto de horarios |
| `src/lib/turno.ts` | En el build busca en COLFAR el afiche de farmacias de turno |

## Islas React

| Archivo | Qué hace en el navegador |
| --- | --- |
| `CatalogFilters.tsx` | Filtra el catálogo por categoría y búsqueda |
| `VerMasModal.tsx` | Abre la ficha y completa el enlace de WhatsApp del preparado |
| `MobileNav.tsx` | Abre y cierra el menú en pantallas chicas |

El HTML de las tarjetas ya sale generado. Esas islas solo agregan interacción.

## Flujo de datos

```
JSON de contenido
    → colecciones Astro (esquema Zod)
    → páginas .astro
    → HTML estático en dist/
    → el navegador hidrata islas y el script de horario
```

Los productos, textos, teléfonos y horarios visibles salen de JSON. El diseño y el orden interno del catálogo salen del código.
