import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:4322';
const OUT = path.resolve('scripts/.auditoria-salida/fixes');
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const hallazgos = [];

async function medir(page, etiqueta) {
  return page.evaluate((nombre) => {
    const titulos = [...document.querySelectorAll('.tarjeta-inicio h3')]
      .map((el) => ({ texto: el.textContent.trim(), sw: el.scrollWidth, cw: el.clientWidth }))
      .filter((item) => item.sw > item.cw + 1);
    const overflowX = document.documentElement.scrollWidth - window.innerWidth;
    const estado = [...document.querySelectorAll('[data-estado-etiqueta]')].map((el) => el.textContent);
    const strong = document.querySelector('.barra-estado strong');
    const strongBox = strong?.getBoundingClientRect();
    const wa = document.querySelector('.whatsapp-flotante')?.getBoundingClientRect();
    const cta = document.querySelector('.hero-ctas .btn-oliva')?.getBoundingClientRect();
    const overlapCta = wa && cta ? !(wa.right < cta.left || wa.left > cta.right || wa.bottom < cta.top || wa.top > cta.bottom) : false;
    return {
      nombre,
      overflowX,
      titulosCortados: titulos,
      estado,
      strongAlto: strongBox ? Math.round(strongBox.height) : null,
      overlapCta,
      gridCols: getComputedStyle(document.querySelector('.grid-cosmetica, .grid-catalogo') || document.body).gridTemplateColumns,
    };
  }, etiqueta);
}

for (const vp of [
  { name: '375', width: 375, height: 812 },
  { name: '390', width: 390, height: 844 },
  { name: '768', width: 768, height: 1024 },
  { name: '1024', width: 1024, height: 768 },
]) {
  const context = await browser.newContext({ viewport: vp, locale: 'es-AR', timezoneId: 'America/Argentina/Buenos_Aires' });
  const page = await context.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  hallazgos.push(await medir(page, `${vp.name} home`));
  await page.screenshot({ path: path.join(OUT, `${vp.name}-home.png`) });

  await page.locator('.hero-ctas').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `${vp.name}-hero-cta.png`) });
  hallazgos.push(await medir(page, `${vp.name} hero-cta`));

  await page.locator('.grid-cosmetica').scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `${vp.name}-cards.png`) });

  await page.locator('.footer-logo').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  await page.locator('.footer-col').first().screenshot({ path: path.join(OUT, `${vp.name}-footer.png`) });

  await page.goto(`${BASE}/preparados/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  hallazgos.push(await medir(page, `${vp.name} preparados`));
  await page.locator('.grid-catalogo').scrollIntoViewIfNeeded();
  await page.screenshot({ path: path.join(OUT, `${vp.name}-catalogo.png`) });

  await page.goto(`${BASE}/articulos/`, { waitUntil: 'networkidle' });
  await page.locator('.articulo-meta').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  const overlapConsultar = await page.evaluate(() => {
    const wa = document.querySelector('.whatsapp-flotante')?.getBoundingClientRect();
    const btn = [...document.querySelectorAll('.articulo-meta .btn-mini')].find((el) => {
      const r = el.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    });
    if (!wa || !btn) return false;
    const r = btn.getBoundingClientRect();
    return !(wa.right < r.left || wa.left > r.right || wa.bottom < r.top || wa.top > r.bottom);
  });
  hallazgos.push({ nombre: `${vp.name} articulos`, overlapConsultar, estado: await page.locator('[data-estado-etiqueta]').allTextContents() });
  await page.screenshot({ path: path.join(OUT, `${vp.name}-articulos.png`) });
  await context.close();
}

const contextHora = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  locale: 'es-AR',
  timezoneId: 'America/Argentina/Buenos_Aires',
});
const pageHora = await contextHora.newPage();
await pageHora.clock.install({ time: new Date('2026-12-19T16:22:00-03:00') });
for (const ruta of ['/', '/preparados/', '/laboratorio/', '/historia/', '/articulos/']) {
  await pageHora.goto(`${BASE}${ruta}`, { waitUntil: 'networkidle' });
  hallazgos.push({
    nombre: `hora sabado 16:22 ${ruta}`,
    estado: await pageHora.locator('[data-estado-etiqueta]').allTextContents(),
  });
}
await contextHora.close();
await browser.close();

fs.writeFileSync(path.join(OUT, 'resultado.json'), JSON.stringify(hallazgos, null, 2));
console.log(JSON.stringify(hallazgos, null, 2));
