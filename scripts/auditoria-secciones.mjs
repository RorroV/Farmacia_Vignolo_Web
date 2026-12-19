import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:4322';
const OUT = path.resolve('scripts/.auditoria-salida/secciones');
fs.mkdirSync(OUT, { recursive: true });

const casos = [
  { name: 'm375', width: 375, height: 812, ruta: '/', selectores: ['.hero-d', '.receta-d', '.grid-cosmetica', '.contact-section', '.instagram-posts-section', '.footer-d'] },
  { name: 'm375', width: 375, height: 812, ruta: '/preparados/', selectores: ['.page-header-d', '.filtros', '.grid-catalogo', '.footer-d'] },
  { name: 't768', width: 768, height: 1024, ruta: '/', selectores: ['.hero-d', '.receta-d', '.contact-section', '.footer-d'] },
  { name: 'l1024', width: 1024, height: 768, ruta: '/', selectores: ['.hero-d', '.lineas-d', '.receta-d', '.contact-section', '.footer-d'] },
  { name: 'l1024', width: 1024, height: 768, ruta: '/preparados/', selectores: ['.page-header-d', '.grid-catalogo'] },
  { name: 'd1280', width: 1280, height: 800, ruta: '/', selectores: ['.hero-d', '.receta-d', '.contact-section', '.footer-d'] },
];

const browser = await chromium.launch();
const medidas = [];

for (const caso of casos) {
  const context = await browser.newContext({
    viewport: { width: caso.width, height: caso.height },
    locale: 'es-AR',
    timezoneId: 'America/Argentina/Buenos_Aires',
  });
  const page = await context.newPage();
  await page.goto(`${BASE}${caso.ruta}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);

  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));

  for (const selector of caso.selectores) {
    const loc = page.locator(selector).first();
    if (await loc.count()) {
      await loc.scrollIntoViewIfNeeded();
      const file = `${caso.name}${caso.ruta.replaceAll('/', '_')}${selector.replaceAll('.', '_')}.png`;
      await page.screenshot({ path: path.join(OUT, file) });
    }
  }

  const titulosCortados = await page.evaluate(() => {
    return [...document.querySelectorAll('.tarjeta-inicio h3, .page-header-d h1, .receta-d h2, .titulo-seccion, .hero-d h1')]
      .map((el) => ({
        texto: el.textContent?.trim().slice(0, 70),
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
        overflow: el.scrollWidth > el.clientWidth + 1,
      }))
      .filter((item) => item.overflow);
  });

  medidas.push({ caso: `${caso.name} ${caso.ruta}`, overflow, titulosCortados });
  await context.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'medidas.json'), JSON.stringify(medidas, null, 2));
console.log(JSON.stringify(medidas, null, 2));
