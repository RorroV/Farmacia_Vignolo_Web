# Plan: páginas temáticas para búsquedas

Estado: publicadas el 19 de diciembre de 2026, con la pasada de tono, el submenú **Temas** en el pie y el ajuste de diseño de la entrada. La lista de preparados se puede ampliar cuando esté el listado completo. La auditoría de esa pasada está en [auditoria-paginas-tematicas.md](auditoria-paginas-tematicas.md).

La idea es tener páginas que expliquen un tema y lo que hace la farmacia. Los enlaces viven en el pie, cerrados dentro de **Temas**. Especialidades del pie vuelve a apuntar al catálogo.

Una página distinta por cada frase de búsqueda no conviene. Varias de esas frases hablan del mismo servicio. Catorce páginas cortas, parecidas entre sí, compiten unas con otras y Google las puede tratar como contenido pobre.

## Criterio

- Una página por tema real, no por cada variante de búsqueda.
- Cada página explica qué es el tema, qué hace Farmacia Vignolo en Santa Fe, y enlaza al catálogo, al laboratorio o a WhatsApp.
- El texto tiene que ser propio y útil. No alcanza con repetir la keyword.
- Solo se publica un tema si la farmacia realmente lo ofrece.
- Las páginas actuales se refuerzan cuando ya cubren la búsqueda. No se duplican.

## Búsquedas y dónde deberían vivir

| Búsqueda | Dónde conviene resolverla |
| --- | --- |
| farmacia en Santa Fe | Inicio, ya existente |
| farmacia magistral Santa Fe | Inicio y laboratorio |
| farmacia preparadora | Inicio |
| La Redonda Santa Fe | Inicio e historia |
| laboratorio magistral | `/laboratorio/`, ya existente |
| preparados magistrales Santa Fe | `/preparados/`, ya existente |
| recetas magistrales | `/preparados/` y el artículo actual sobre fórmula magistral |
| fitoterapia Santa Fe | Página temática nueva, enlazada al catálogo `?cat=fitoterapia` |
| flores de Bach Santa Fe | Página temática nueva, enlazada al catálogo `?cat=flores` |
| homeopatía Santa Fe | Página temática nueva, enlazada al catálogo `?cat=homeopatia` |
| dermocosmética | Página temática nueva, enlazada al catálogo `?cat=cosmetica` |
| suplementos naturales Santa Fe | Página temática nueva, enlazada al catálogo `?cat=suplementos` |
| medicamentos naturales Santa Fe | La misma página de fitoterapia y medicamentos naturales, si la farmacia usa ese nombre para esa línea |
| medicina ortomolecular Santa Fe | Página temática nueva, solo si confirman que ofrecen ese servicio |

## Páginas nuevas propuestas

Rutas tentativas, editables desde el CMS cuando se implemente:

1. `/fitoterapia/`  
   Fitoterapia y medicamentos naturales en Santa Fe. Qué se prepara, tinturas, consulta con la farmacéutica, enlace al catálogo.

2. `/flores-de-bach/`  
   Flores de Bach en Santa Fe. Qué son, cómo se indican en la farmacia, enlace al catálogo y al artículo actual.

3. `/homeopatia/`  
   Homeopatía en Santa Fe. Qué se elabora, enlace al catálogo.

4. `/dermocosmetica/`  
   Dermocosmética en Santa Fe. Línea cosmética del laboratorio, enlace al catálogo.

5. `/suplementos/`  
   Suplementos naturales en Santa Fe. Qué hay en el catálogo, enlace a `?cat=suplementos`.

6. `/medicina-ortomolecular/`  
   Solo si la farmacia confirma que ofrece medicina ortomolecular. Tiene que explicar qué hacen ellos, no un texto genérico copiado.

No hace falta una página aparte para “tratamientos naturales” si ya existe la de fitoterapia y medicamentos naturales. Dos páginas casi iguales se pisan.

## Enlaces

Cuando existan las páginas:

- En el pie, el ítem **Temas** abre las seis páginas.
- Especialidades del pie apunta al catálogo filtrado.
- Cada página temática enlaza al catálogo de esa línea y a WhatsApp.

Los artículos de hoy son tarjetas cortas dentro de `/articulos/`. Las páginas temáticas serían piezas propias, con URL, título, descripción y un texto más completo.

## Contenido mínimo de cada página

- Título SEO y descripción propios
- Un `h1` con el tema y Santa Fe, cuando corresponda
- Qué es
- Qué hace la farmacia
- Cómo consultar o pedir
- Enlace al catálogo de esa línea
- Aviso de consultar a la farmacéutica o al médico, cuando el tema sea de salud

Hace falta que la farmacia aporte o revise el texto: qué ofrecen de verdad, qué no hacen, y si usan los nombres “medicamentos naturales” y “medicina ortomolecular”.

## Relación con otros pendientes

- Las fichas de producto y el JSON-LD están en [plan-fichas-producto.md](plan-fichas-producto.md).
- Canónica y sitemap usan `https://farmaciavignolo.com`.
- No poner listas de keywords en el pie.

## Orden sugerido al retomar

1. Confirmar qué temas ofrece la farmacia, sobre todo ortomolecular y medicamentos naturales.
2. Definir si las páginas temáticas reemplazan o complementan las tarjetas de `/articulos/`.
3. Escribir o revisar los textos.
4. Crear las páginas, los enlaces internos y los títulos SEO.
5. Verificar en el navegador cada página nueva y los enlaces desde inicio, catálogo y pie.
