import type { ProductoPublicado } from './catalogo';

/** Campos que usa la ficha rápida del catálogo. */
export function datosModal(productos: ProductoPublicado[]) {
  return productos.map(({ id, titulo, subtitulo, descripcion, activos, presentacion, badge, badgeEstilo, imagenFichaSrc }) => ({
    id, titulo, subtitulo, descripcion, activos, presentacion, badge, badgeEstilo, imagenFichaSrc,
  }));
}
