import { getCollection, getEntry } from 'astro:content';
import { getImage } from 'astro:assets';

export type ProductoPublicado = {
  id: string;
  categoria: string;
  titulo: string;
  subtitulo: string;
  tituloCorto: string;
  subtituloCorto: string;
  textoCorto: string;
  descripcion: string;
  activos: string;
  presentacion: string;
  badge: string;
  badgeEstilo: string;
  destacado: boolean;
  imagenTarjetaSrc: string;
  imagenFichaSrc: string;
  imagenTarjeta: ImageMetadata;
  fondoTarjeta: string;
};

export async function cargarProductosPublicados(): Promise<ProductoPublicado[]> {
  const entradas = await getCollection('productos', ({ data }) => data.publicado);
  const ordenCatalogo = [
    'serum-hialuronico', 'serum-botox', 'serum-vitamina-c', 'serum-dmae', 'serum-arbutina', 'serum-niacinamida', 'serum-melatonina', 'serum-retinol', 'serum-coenzima-q10', 'bruma-hialuronico', 'emulsion-hialuronico', 'emulsion-hidronutritiva', 'emulsion-avena', 'crema-flor-de-loto', 'locion-limpieza', 'agua-termal', 'crema-corporal-reductora', 'crema-venotonica', 'aceite-ricino', 'locion-calaguala', 'tintura-equinacea', 'capsulas-equinacea-vitc', 'jarabe-hierbas', 'melena-de-leon', 'sangre-de-drago', 'tintura-venotonica', 'vinagre-manzana', 'clorofila-liquida', 'chlorella', 'gotas-fitoreductoras', 'name-silvestre', 'cimicifuga', 'tintura-bardana', 'aceite-menta', 'dhea-juventud', '5htp-triptofano', 'ovulos-borico', 'ovulos-calendula', 'capsulas-medida', 'cremas-medicas', 'jarabes-suspensiones', 'treonato-magnesio', 'curcumina-liposomal', 'glutation-liposomal', 'vitamina-c-liposomal', 'complejo-si-liposomal', 'hierro-liposomal', 'ashwagandha', 'l-glutamina', 'vitamina-k2', 'vitamina-d3', 'zinc-quelatado', 'colageno-hidrolizado', 'magnesio-quelatado', 'psyllium-husk', 'maca-andina', 'espirulina', 'omega-3', 'resveratrol', 'betacaroteno', 'agua-de-mar', 'rescue-remedy', 'flores-personalizadas', 'flores-buen-dormir', 'flores-concentracion', 'globulos-homeopaticos', 'gotas-homeopaticas', 'complejos-homeopaticos', 'gel-arnica', 'capsulas-antirreumaticas', 'aceite-menta-dolor',
  ];
  const indice = new Map(ordenCatalogo.map((id, i) => [id, i]));
  const ordenados = entradas.sort((a, b) => (indice.get(a.data.id) ?? 999) - (indice.get(b.data.id) ?? 999));
  const salida: ProductoPublicado[] = [];

  for (const entrada of ordenados) {
    const tarjeta = await getImage({ src: entrada.data.imagenTarjeta, format: 'webp' });
    const fichaSrc = entrada.data.imagenFicha
      ? (await getImage({ src: entrada.data.imagenFicha, format: 'webp' })).src
      : tarjeta.src;

    salida.push({
      id: entrada.data.id,
      categoria: entrada.data.categoria.id,
      titulo: entrada.data.titulo,
      subtitulo: entrada.data.subtitulo,
      tituloCorto: entrada.data.tituloCorto ?? entrada.data.titulo,
      subtituloCorto: entrada.data.subtituloCorto ?? entrada.data.subtitulo,
      textoCorto: entrada.data.textoCorto ?? `Contiene: ${entrada.data.activos}`,
      descripcion: entrada.data.descripcion,
      activos: entrada.data.activos,
      presentacion: entrada.data.presentacion,
      badge: entrada.data.badge,
      badgeEstilo: entrada.data.badgeEstilo,
      destacado: entrada.data.destacado,
      imagenTarjetaSrc: tarjeta.src,
      imagenFichaSrc: fichaSrc,
      imagenTarjeta: entrada.data.imagenTarjeta,
      fondoTarjeta: entrada.data.fondoTarjeta ?? '#F1ECF0',
    });
  }

  return salida;
}

export async function cargarCategoriasOrdenadas() {
  const categorias = await getCollection('categorias');
  return categorias
    .map((entrada) => entrada.data)
    .sort((a, b) => a.orden - b.orden);
}

export { urlConsultaPreparado, urlWhatsapp } from './whatsapp';

export async function cargarSitio() {
  const sitio = await getEntry('sitio', 'datos');
  if (!sitio) {
    throw new Error('Falta src/content/sitio/datos.json');
  }
  return sitio.data;
}

export async function cargarPagina(id: string) {
  const pagina = await getEntry('paginas', id);
  if (!pagina) {
    throw new Error(`Falta la página ${id}`);
  }
  return pagina.data;
}

export function productosPorIds(productos: ProductoPublicado[], ids: string[]) {
  const porId = new Map(productos.map((producto) => [producto.id, producto]));
  return ids.flatMap((id) => {
    const producto = porId.get(id);
    return producto ? [producto] : [];
  });
}
