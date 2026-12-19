# Plan: fichas de producto y JSON-LD

Estado: implementado el 19 de diciembre de 2026.

Cada preparado publicado tiene URL propia en `/preparados/<id>/`. El catálogo y el inicio siguen abriendo el modal con **Ver más**. En la barra inferior de la tarjeta hay un icono `>` discreto que lleva a la ficha.

## Qué se publicó

- Ruta estática `/preparados/[id]/` solo para `publicado: true`.
- Página con foto, título, subtítulo, descripción, activos, presentación, categoría y consulta por WhatsApp.
- Título y descripción SEO: se usan `seoTitulo` y `seoDescripcion` si tienen texto. Si están vacíos, se arman con el nombre del preparado y la descripción del CMS.
- JSON-LD `Product` con nombre, descripción, imagen, sku, URL, marca y categoría. No hay `offers`: el CMS no tiene precio, moneda ni stock, y no se inventan.
- Canónica, Open Graph y sitemap con `https://farmaciavignolo.com`.
- El modal se mantiene como vista rápida.

## Qué sigue faltando para un resultado enriquecido de producto

Google suele pedir precio, moneda y disponibilidad. Esos campos no están en el CMS. Cuando existan, se pueden sumar al JSON-LD sin cambiar la URL de la ficha.

No inventar precios, reseñas ni stock.
