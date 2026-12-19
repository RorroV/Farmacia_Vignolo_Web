# Auditoría de la ficha de producto

Revisión del 19 de diciembre de 2026, sobre `/preparados/serum-hialuronico/` y las tarjetas del inicio. No había un diseño previo de página de detalle: la primera versión se armó con el encabezado de las páginas internas y el contenido del modal.

## Lo que funciona

- La ficha tiene URL propia, miga de pan, foto, descripción, activos, presentación y consulta por WhatsApp.
- En el celular, los dos botones quedan uno debajo del otro y ocupan el ancho útil.
- El icono `>` de la tarjeta es chico y está en la barra inferior. **Ver más** sigue siendo el botón visible y abre el modal.

## Comentarios de mejora

1. **El encabezado repite la identidad del preparado y empuja la ficha hacia abajo.** En escritorio, la miga ya trae el nombre completo, después viene la categoría, un H1 de 48 px y el subtítulo. Recién ahí aparece la foto. En un celular de 390 px el H1 ocupa tres líneas y la foto empieza cerca de los 600 px. La consulta por WhatsApp queda todavía más abajo, después de un afiche alto. Conviene dejar en el encabezado solo la miga, y poner categoría, nombre y subtítulo junto a la foto, como en el modal.

2. **La foto de ficha es un afiche vertical, y la columna de texto queda corta al lado.** El afiche mide unos 479 × 744. Con `max-height: 520px` la columna de la foto llega a 576 px y el texto, en escritorio, a unos 276 px. Queda un vacío grande debajo de los botones. En el celular el afiche ocupa casi toda la pantalla antes de la descripción. Hay que bajar la altura máxima, sobre todo en pantallas chicas, y alinear el texto arriba.

3. **El marco lavanda no acompaña el resto del sitio.** `#F1ECF0` sirve en la foto chica de la tarjeta. En la ficha grande conviene un fondo crema, borde suave y el mismo radio de las otras cajas.

4. **Activos y presentación se leen como párrafos sueltos.** El modal usa la misma fórmula, pero en la página propia se pueden separar etiqueta y dato, para escanear línea, activos y envase sin releer el párrafo.

5. **Falta el aviso de consulta profesional.** El pie ya dice “Ante cualquier duda, consultá a tu farmacéutico o médico.” En una ficha de preparado de salud ese aviso tiene que estar junto a los datos, no solo al final de la página.

6. **La miga con el nombre largo se parte en dos líneas en el celular.** Está bien que envuelva. El nombre actual necesita un color más apagado para que no compita con el H1.

7. **El icono `>` se ve, pero el área de toque es de 32 px.** El dibujo puede seguir chico y discreto. El área clickeable tiene que llegar a 44 px. El trazo tiene que ser un chevron, no un triángulo relleno.

8. **En el inicio, la vitrina y los mini de fitoterapia no llevan a la ficha.** Las tarjetas de cosmética sí. La vitrina abre el modal, que es lo correcto como acción principal. Igual hace falta el mismo `>` discreto junto al nombre. En fitoterapia el clic principal puede seguir yendo al catálogo, con el `>` al lado.

9. **El botón de la vitrina dice “Ver ficha” y abre el modal.** El nombre accesible tiene que coincidir con lo que hace: abrir la vista rápida.

## Qué se implementa

Los nueve puntos. No se agregan precio, stock ni reseñas. El modal sigue siendo la vista por defecto.
