# Actualización de productos

El catálogo vive en archivos. Cada preparado es un JSON en `src/content/productos/` y sus fotos están en `src/assets/productos/<id>/`.

Hoy hay 71 productos. Todos tienen `publicado: true`.

## Dónde se ven

- `/preparados/`: todas las tarjetas publicadas, con filtro y búsqueda. La página trae las primeras 12 y suma de a 12 al bajar. La cantidad está en `src/lib/catalogo-tanda.ts`.
- `/lineas/<slug>/`: los preparados de una categoría.
- `/preparados/<id>/`: ficha propia de cada preparado publicado, con JSON-LD `Product`.
- Inicio: solo los ids listados en `home.json` (`idsCosmetica`, `idsVitrina`, `idsFito`).
- Modal “Ver más”: vista rápida con foto, activos, presentación y consulta por WhatsApp. Solo está en `/preparados/`.
- En el inicio, la tarjeta de cosmética, la vitrina y los mini de fitoterapia son enlaces directos a la ficha.
- Icono `>` en la barra inferior de la tarjeta de `/preparados/`: abre la ficha. En esas tarjetas, el botón principal sigue siendo **Ver más**, que abre el modal.
- Botón “Consultar”: abre WhatsApp con el nombre y el badge del preparado.

Un producto con `publicado: false` no entra en `cargarProductosPublicados()` y no aparece en el sitio.

## Campos de un producto

Ejemplo: `src/content/productos/serum-hialuronico.json`.

| Campo | Obligatorio | Uso |
| --- | --- | --- |
| `id` | sí | Identificador. Tiene que coincidir con el nombre del archivo y con la carpeta de fotos |
| `categoria` | sí | Slug de una categoría existente, por ejemplo `cosmetica` |
| `titulo` | sí | Nombre en la tarjeta, el modal y el mensaje de WhatsApp |
| `subtitulo` | sí | Línea debajo del título |
| `tituloCorto` | no | Nombre breve para el inicio. Si falta, se usa `titulo` |
| `subtituloCorto` | no | Línea breve para el inicio. Si falta, se usa `subtitulo` |
| `textoCorto` | no | Texto de la tarjeta del inicio. Si falta, se arma con “Contiene:” y `activos` |
| `descripcion` | sí | Texto de la ficha |
| `activos` | sí | Principios activos |
| `presentacion` | sí | Envase o formato |
| `badge` | sí | Etiqueta de la tarjeta y del mensaje de WhatsApp |
| `badgeEstilo` | sí | Clase visual, por ejemplo `pill-terracotta` |
| `destacado` | sí | Marca de destacado en el JSON |
| `publicado` | sí | `true` lo muestra; `false` lo oculta |
| `imagenTarjeta` | sí | Ruta relativa a la foto de la tarjeta |
| `fondoTarjeta` | no | Color de fondo de la foto, por ejemplo `#EEEDEB`. Tiene que ser el mismo fondo de la imagen para que no se vea el borde. Si falta, es `#F1ECF0` |
| `imagenFicha` | no | Foto grande del modal. Si falta, se usa la de la tarjeta |
| `seoTitulo` | sí | Título SEO de la ficha. Si está vacío, se usa el nombre del preparado y Farmacia Vignolo |
| `seoDescripcion` | sí | Descripción SEO de la ficha. Si está vacía, se usa `descripcion` |

La categoría tiene que existir en `src/content/categorias/`. El slug del JSON de categoría es el valor que se escribe en `categoria`.

## Cambiar un producto existente

1. Editar `src/content/productos/<id>.json`.
2. Si cambia la foto, reemplazar el archivo en `src/assets/productos/<id>/` y actualizar `imagenTarjeta` o `imagenFicha` si cambió el nombre o la extensión.
3. Guardar y recargar `npm run dev`.
4. Revisar `/preparados/`, la ficha `/preparados/<id>/` y, si el id está en la home, también `/`.

Astro optimiza las fotos a WebP en el build. No hace falta generar el WebP a mano.

## Agregar un producto

1. Crear la carpeta `src/assets/productos/<id>/`.
2. Copiar `tarjeta.jpg` (u otra extensión) y, si hay, `ficha.png`.
3. Crear `src/content/productos/<id>.json` con todos los campos obligatorios.
4. Usar un `id` nuevo, en minúsculas y con guiones.
5. Si el producto tiene que salir en la home, agregar el `id` en `idsCosmetica`, `idsVitrina` o `idsFito` de `src/content/paginas/home.json`.

El orden del catálogo no sale del nombre del archivo. Está fijo en `ordenCatalogo`, dentro de `src/lib/catalogo.ts`. Un id que no esté en esa lista queda al final. Para ubicarlo en un lugar concreto hay que agregar el id en ese array.

## Ocultar o quitar

- Ocultar sin borrar: `"publicado": false`.
- Quitar del todo: borrar el JSON, la carpeta de fotos y el id de `ordenCatalogo` y de las listas de la home si estaba.

Si un id de la home no existe o no está publicado, `productosPorIds` lo omite y esa tarjeta no se muestra.

## Categorías

Cada categoría es un JSON en `src/content/categorias/`.

| Campo | Uso |
| --- | --- |
| `slug` | Valor de filtro, por ejemplo `/preparados/?cat=cosmetica` |
| `nombreBurbuja` | Nombre corto |
| `nombreFiltroHome` | Filtro de inicio |
| `nombreFiltroPreparados` | Botón de filtro en el catálogo |
| `nombreMenu` | Nombre de menú; puede ser `null` |
| `icono` | Clase de ícono guardada en el JSON |
| `orden` | Orden de los botones de filtro |
| `titulo` | Título de la página `/lineas/<slug>/` |
| `descripcion` | Bajada de esa página |
| `imagen`, `imagenAlt` | Foto de la portada. Sin foto se muestra un panel oliva con el ícono de la línea |
| `guia` | Slug de la guía relacionada, por ejemplo `fitoterapia` |
| `tambien` | Ids de preparados de otra categoría que también se muestran en esta línea |

Cambiar `nombreFiltroPreparados` cambia el texto del botón. Cambiar `slug` obliga a actualizar los productos y los enlaces que usan ese slug.

## Importar desde el catálogo anterior

`catalogo.json` es el catálogo del sitio HTML viejo. El script:

```bash
npm run importar-catalogo
```

lee ese archivo, exige 71 productos, copia las fotos a `src/assets/productos/<id>/` y reescribe cada JSON en `src/content/productos/`. Pisa ediciones hechas a mano en esos JSON.

Para el día a día conviene editar el JSON y las fotos del producto, sin correr el importador.

## Qué no se actualiza solo

- El orden del catálogo, salvo que se edite `ordenCatalogo`.
- Las listas de la home.
- El texto del mensaje de WhatsApp de consulta, que está en `src/lib/whatsapp.ts`.
- El número de WhatsApp, que está en `datos.json` y vale para todos los productos.

Después de cualquier cambio hay que volver a construir y publicar para que se vea en el sitio en línea.
