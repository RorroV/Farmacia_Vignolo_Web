import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const catalogo = JSON.parse(fs.readFileSync(path.join(root, 'catalogo.json'), 'utf8'));

if (!Array.isArray(catalogo) || catalogo.length !== 71) {
  throw new Error(`Se esperaban 71 productos, hay ${catalogo.length}`);
}

const productosDir = path.join(root, 'src', 'content', 'productos');
const assetsDir = path.join(root, 'src', 'assets', 'productos');
fs.mkdirSync(productosDir, { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });

const ids = new Set();

for (const producto of catalogo) {
  if (!producto.id || ids.has(producto.id)) {
    throw new Error(`id inválido o duplicado: ${producto.id}`);
  }
  ids.add(producto.id);

  const origenTarjeta = path.join(root, producto.image);
  if (!fs.existsSync(origenTarjeta)) {
    throw new Error(`Falta imagen de tarjeta: ${producto.image}`);
  }

  const extTarjeta = path.extname(origenTarjeta);
  const dirProducto = path.join(assetsDir, producto.id);
  fs.mkdirSync(dirProducto, { recursive: true });
  const destinoTarjeta = path.join(dirProducto, `tarjeta${extTarjeta}`);
  fs.copyFileSync(origenTarjeta, destinoTarjeta);

  let imagenFicha;
  if (producto.slide) {
    const origenFicha = path.join(root, producto.slide);
    if (!fs.existsSync(origenFicha)) {
      throw new Error(`Falta imagen de ficha: ${producto.slide}`);
    }
    const extFicha = path.extname(origenFicha);
    const destinoFicha = path.join(dirProducto, `ficha${extFicha}`);
    fs.copyFileSync(origenFicha, destinoFicha);
    imagenFicha = `../../assets/productos/${producto.id}/ficha${extFicha}`;
  }

  const salida = {
    id: producto.id,
    categoria: producto.category,
    titulo: producto.title,
    subtitulo: producto.subtitle,
    descripcion: producto.desc,
    activos: producto.actives,
    presentacion: producto.presentation,
    badge: producto.badge,
    badgeEstilo: producto.badge_class,
    destacado: Boolean(producto.featured),
    publicado: true,
    imagenTarjeta: `../../assets/productos/${producto.id}/tarjeta${extTarjeta}`,
    seoTitulo: '',
    seoDescripcion: '',
  };

  if (imagenFicha) {
    salida.imagenFicha = imagenFicha;
  }

  fs.writeFileSync(
    path.join(productosDir, `${producto.id}.json`),
    `${JSON.stringify(salida, null, 2)}\n`,
    'utf8',
  );
}

console.log(`Importados ${ids.size} productos`);
