import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:4322';
const OUT = path.resolve('scripts/.auditoria-salida/exhaustiva');
const RUTAS = ['/', '/preparados/', '/laboratorio/', '/historia/', '/articulos/'];
const VIEWPORTS = [
  { name: '375', width: 375, height: 812 },
  { name: '390', width: 390, height: 844 },
  { name: '768', width: 768, height: 1024 },
  { name: '820', width: 820, height: 1180 },
  { name: '1024', width: 1024, height: 768 },
  { name: '1280', width: 1280, height: 800 },
  { name: '1440', width: 1440, height: 900 },
];

fs.mkdirSync(OUT, { recursive: true });

function recogerHallazgos() {
  const hallazgos = [];
  const vw = window.innerWidth;
  const overflowX = document.documentElement.scrollWidth - vw;
  if (overflowX > 2) hallazgos.push({ tipo: 'overflow-x', detalle: `${document.documentElement.scrollWidth} > ${vw}` });

  const skip = document.querySelector('.skip-link');
  const ignorar = (el) => el === skip || el.closest('.skip-link') || el.closest('.vitrina-scroll') || el.classList.contains('vitrina-item-mobile');

  for (const el of document.querySelectorAll('h1, h2, h3, .tarjeta-inicio, .btn-oliva, .btn-linea, .btn-wa, .linea-item, .chip-abierto, .footer-logo, .buscador-fila input')) {
    if (ignorar(el)) continue;
    const estilo = getComputedStyle(el);
    if (estilo.display === 'none' || estilo.visibility === 'hidden') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      if (el.classList.contains('footer-logo')) hallazgos.push({ tipo: 'logo-footer-invisible', detalle: `w=${rect.width} h=${rect.height}` });
      continue;
    }
    if (el.scrollWidth > el.clientWidth + 2 && estilo.overflowX !== 'auto' && estilo.overflowX !== 'scroll') {
      hallazgos.push({
        tipo: 'texto-desborda',
        detalle: `${el.tagName.toLowerCase()}${el.className ? '.' + String(el.className).split(' ')[0] : ''} "${(el.textContent || '').trim().slice(0, 70)}" ${el.scrollWidth}>${el.clientWidth}`,
      });
    }
  }

  const logo = document.querySelector('.footer-logo');
  if (logo) {
    const estilo = getComputedStyle(logo);
    const rect = logo.getBoundingClientRect();
    hallazgos.push({
      tipo: 'logo-footer-medida',
      detalle: `src=${logo.currentSrc || logo.src} ${Math.round(rect.width)}x${Math.round(rect.height)} blend=${estilo.mixBlendMode} opacity=${estilo.opacity} complete=${logo.complete} natural=${logo.naturalWidth}x${logo.naturalHeight}`,
    });
  }

  const wa = document.querySelector('.whatsapp-flotante');
  if (wa) {
    const waRect = wa.getBoundingClientRect();
    for (const el of document.querySelectorAll('.hero-ctas a, .btn-wa, .btn-mini, .tarjeta-inicio h3, .tarjeta-pie, .btn-instagram-follow, .btn-facebook-follow, .btn-farmacias-turno, .chip-abierto')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const overlap = !(waRect.right < r.left || waRect.left > r.right || waRect.bottom < r.top || waRect.top > r.bottom);
      if (overlap) {
        hallazgos.push({ tipo: 'solape-whatsapp', detalle: `${el.tagName.toLowerCase()} "${(el.textContent || '').trim().slice(0, 50)}"` });
      }
    }
  }

  return hallazgos;
}

const browser = await chromium.launch();
const reporte = { paginas: [], horas: [], flujos: [], extras: [] };

for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({
    viewport,
    locale: 'es-AR',
    timezoneId: 'America/Argentina/Buenos_Aires',
  });
  const page = await context.newPage();
  const consola = [];
  page.on('pageerror', (err) => consola.push(String(err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consola.push(msg.text());
  });

  for (const ruta of RUTAS) {
    consola.length = 0;
    const respuesta = await page.goto(`${BASE}${ruta}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(350);
    const estado = await page.locator('[data-estado-etiqueta]').allTextContents();
    const hallazgos = await page.evaluate(recogerHallazgos);
    const shot = path.join(OUT, `${viewport.name}${ruta.replaceAll('/', '_') || '_home'}.png`);
    await page.screenshot({ path: shot, fullPage: false });
    reporte.paginas.push({
      viewport: viewport.name,
      ruta,
      status: respuesta?.status(),
      estado,
      consola: [...consola],
      hallazgos: hallazgos.filter((h) => h.tipo !== 'logo-footer-medida'),
      logo: hallazgos.find((h) => h.tipo === 'logo-footer-medida')?.detalle,
      captura: shot,
    });
  }
  await context.close();
}

const contextHora = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  locale: 'es-AR',
  timezoneId: 'America/Argentina/Buenos_Aires',
});
const pageHora = await contextHora.newPage();
const casosHora = [
  ['sabado-08-30', '2026-12-19T08:30:00-03:00'],
  ['sabado-09-00', '2026-12-19T09:00:00-03:00'],
  ['sabado-12-59', '2026-12-19T12:59:00-03:00'],
  ['sabado-13-00', '2026-12-19T13:00:00-03:00'],
  ['sabado-16-22', '2026-12-19T16:22:00-03:00'],
  ['viernes-12-29', '2026-12-18T12:29:00-03:00'],
  ['viernes-12-30', '2026-12-18T12:30:00-03:00'],
  ['viernes-15-59', '2026-12-18T15:59:00-03:00'],
  ['viernes-16-00', '2026-12-18T16:00:00-03:00'],
  ['viernes-20-00', '2026-12-18T20:00:00-03:00'],
  ['domingo-11-00', '2026-12-20T11:00:00-03:00'],
  ['lunes-08-00', '2026-12-21T08:00:00-03:00'],
];
for (const [nombre, iso] of casosHora) {
  await pageHora.clock.install({ time: new Date(iso) });
  await pageHora.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await pageHora.waitForTimeout(200);
  reporte.horas.push({
    caso: nombre,
    estado: await pageHora.locator('[data-estado-etiqueta]').allTextContents(),
    abierto: await pageHora.locator('[data-estado-farmacia]').first().getAttribute('data-abierto'),
  });
}

const pageFlujo = await contextHora.newPage();
await pageFlujo.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await pageFlujo.fill('#q-home', 'equinacea');
await Promise.all([
  pageFlujo.waitForURL(/\/preparados\/\?q=equinacea/),
  pageFlujo.click('form.buscador-caja button[type="submit"]'),
]);
await pageFlujo.waitForTimeout(400);
reporte.flujos.push({
  prueba: 'busqueda-home',
  visibles: await pageFlujo.locator('#preparadosGrid .preparado-item:not(.is-hidden)').count(),
  url: pageFlujo.url(),
});

await pageFlujo.fill('#searchPreparados', '');
await pageFlujo.click('.filter-btn[data-filter="cosmetica"]');
await pageFlujo.waitForTimeout(200);
reporte.flujos.push({
  prueba: 'filtro-cosmetica',
  visibles: await pageFlujo.locator('#preparadosGrid .preparado-item:not(.is-hidden)').count(),
});

await pageFlujo.locator('.btn-ver-mas').first().click();
await pageFlujo.waitForTimeout(250);
reporte.flujos.push({ prueba: 'modal-ver-mas', abierto: await pageFlujo.locator('#modalVerMas.is-open').count() });
await pageFlujo.keyboard.press('Escape');

await pageFlujo.setViewportSize({ width: 390, height: 844 });
await pageFlujo.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await pageFlujo.click('.nav-toggle');
reporte.flujos.push({ prueba: 'menu-mobile', abierto: await pageFlujo.locator('.nav-sitio.is-open').count() });

await pageFlujo.setViewportSize({ width: 1280, height: 800 });
await pageFlujo.goto(`${BASE}/`, { waitUntil: 'networkidle' });
const mapa = pageFlujo.locator('.map-container iframe');
await mapa.scrollIntoViewIfNeeded();
await pageFlujo.waitForTimeout(2500);
const mapaBox = await mapa.boundingBox();
const mapaShot = path.join(OUT, 'mapa-1280.png');
await pageFlujo.locator('.contact-section').screenshot({ path: mapaShot });
reporte.extras.push({
  prueba: 'mapa',
  src: await mapa.getAttribute('src'),
  box: mapaBox,
  captura: mapaShot,
});

await pageFlujo.locator('.footer-logo').scrollIntoViewIfNeeded();
await pageFlujo.waitForTimeout(300);
const logoShot = path.join(OUT, 'footer-logo-1280.png');
await pageFlujo.locator('.footer-col').first().screenshot({ path: logoShot });
reporte.extras.push({
  prueba: 'footer-logo',
  captura: logoShot,
  info: await pageFlujo.locator('.footer-logo').evaluate((el) => ({
    src: el.currentSrc || el.src,
    w: el.getBoundingClientRect().width,
    h: el.getBoundingClientRect().height,
    blend: getComputedStyle(el).mixBlendMode,
    complete: el.complete,
    naturalWidth: el.naturalWidth,
  })),
});

for (const ruta of ['/laboratorio/', '/historia/', '/articulos/']) {
  await pageFlujo.setViewportSize({ width: 375, height: 812 });
  await pageFlujo.goto(`${BASE}${ruta}`, { waitUntil: 'networkidle' });
  const shot = path.join(OUT, `interna-375${ruta.replaceAll('/', '_')}.png`);
  await pageFlujo.screenshot({ path: shot, fullPage: false });
  reporte.extras.push({
    prueba: `interna-375 ${ruta}`,
    overflow: await pageFlujo.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
    captura: shot,
  });
}

await contextHora.close();
await browser.close();

const resumen = {
  paginas: reporte.paginas.length,
  conHallazgos: reporte.paginas.filter((p) => p.hallazgos.length || p.consola.length).map((p) => ({
    viewport: p.viewport,
    ruta: p.ruta,
    estado: p.estado,
    consola: p.consola,
    hallazgos: p.hallazgos,
    logo: p.logo,
  })),
  horas: reporte.horas,
  flujos: reporte.flujos,
  extras: reporte.extras,
};
fs.writeFileSync(path.join(OUT, 'reporte.json'), JSON.stringify({ resumen, reporte }, null, 2));
console.log(JSON.stringify(resumen, null, 2));
