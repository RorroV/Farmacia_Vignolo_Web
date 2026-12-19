import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE_URL || 'http://localhost:4322';
const OUT = path.resolve('scripts/.auditoria-salida');
const RUTAS = ['/', '/preparados/', '/laboratorio/', '/historia/', '/articulos/'];
const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-820', width: 820, height: 1180 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'wide-1440', width: 1440, height: 900 },
];

fs.mkdirSync(OUT, { recursive: true });

function hallazgosDePagina() {
  const hallazgos = [];
  const doc = document.documentElement;
  const overflowX = doc.scrollWidth - window.innerWidth;
  if (overflowX > 2) {
    hallazgos.push({ tipo: 'overflow-x', detalle: `scrollWidth ${doc.scrollWidth} > innerWidth ${window.innerWidth}` });
  }

  const visibles = [...document.querySelectorAll('a, button, input, h1, h2, h3, img, iframe, .tarjeta-inicio, .contact-info-card, .instagram-profile-banner, .facebook-profile-banner, .footer-grid, .nav-sitio, .chip-abierto')];
  for (const el of visibles) {
    const estilo = getComputedStyle(el);
    if (estilo.display === 'none' || estilo.visibility === 'hidden') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.right > window.innerWidth + 2 || rect.left < -2) {
      const nombre = el.getAttribute('aria-label') || el.textContent?.trim().slice(0, 60) || el.tagName;
      hallazgos.push({
        tipo: 'fuera-de-viewport',
        detalle: `${el.tagName.toLowerCase()} "${nombre}" left=${Math.round(rect.left)} right=${Math.round(rect.right)} vw=${window.innerWidth}`,
      });
    }
    if (el.scrollWidth > el.clientWidth + 4 && estilo.overflowX !== 'auto' && estilo.overflowX !== 'scroll' && el.tagName !== 'INPUT') {
      const nombre = el.textContent?.trim().slice(0, 60) || el.tagName;
      hallazgos.push({
        tipo: 'texto-desborda',
        detalle: `${el.tagName.toLowerCase()} "${nombre}" scrollWidth=${el.scrollWidth} clientWidth=${el.clientWidth}`,
      });
    }
  }

  const wa = document.querySelector('.whatsapp-flotante');
  if (wa) {
    const waRect = wa.getBoundingClientRect();
    const candidatos = [...document.querySelectorAll('.btn-instagram-follow, .btn-facebook-follow, .btn-farmacias-turno, .social-btn-footer, .footer-bottom')];
    for (const el of candidatos) {
      const r = el.getBoundingClientRect();
      const overlap = !(waRect.right < r.left || waRect.left > r.right || waRect.bottom < r.top || waRect.top > r.bottom);
      if (overlap && r.width > 0) {
        hallazgos.push({ tipo: 'solape-whatsapp', detalle: el.className || el.tagName });
      }
    }
  }

  return hallazgos;
}

const browser = await chromium.launch();
const reporte = [];

for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({ viewport, locale: 'es-AR', timezoneId: 'America/Argentina/Buenos_Aires' });
  const page = await context.newPage();

  for (const ruta of RUTAS) {
    const url = `${BASE}${ruta}`;
    const respuesta = await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    const hallazgos = await page.evaluate(hallazgosDePagina);
    const estado = await page.locator('[data-estado-etiqueta]').allTextContents();
    const shot = path.join(OUT, `${viewport.name}${ruta.replaceAll('/', '_') || '_home'}.png`);
    await page.screenshot({ path: shot, fullPage: true });
    reporte.push({
      viewport: viewport.name,
      ruta,
      status: respuesta?.status(),
      estado,
      hallazgos,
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
await pageHora.clock.install({ time: new Date('2026-12-19T16:22:00-03:00') });
await pageHora.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await pageHora.waitForTimeout(300);
const estadoSabadoTarde = await pageHora.locator('[data-estado-etiqueta]').allTextContents();
reporte.push({ prueba: 'sabado-16-22', estado: estadoSabadoTarde });

await pageHora.clock.setFixedTime(new Date('2026-12-19T10:00:00-03:00'));
await pageHora.reload({ waitUntil: 'networkidle' });
await pageHora.waitForTimeout(300);
const estadoSabadoManana = await pageHora.locator('[data-estado-etiqueta]').allTextContents();
reporte.push({ prueba: 'sabado-10-00', estado: estadoSabadoManana });

await pageHora.clock.setFixedTime(new Date('2026-12-18T17:00:00-03:00'));
await pageHora.reload({ waitUntil: 'networkidle' });
await pageHora.waitForTimeout(300);
const estadoViernesTarde = await pageHora.locator('[data-estado-etiqueta]').allTextContents();
reporte.push({ prueba: 'viernes-17-00', estado: estadoViernesTarde });

const pageFlujo = await contextHora.newPage();
await pageFlujo.setViewportSize({ width: 1280, height: 800 });
await pageFlujo.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await pageFlujo.fill('#q-home', 'equinacea');
await Promise.all([
  pageFlujo.waitForURL(/\/preparados\/\?q=equinacea/),
  pageFlujo.click('button[type="submit"]'),
]);
await pageFlujo.waitForTimeout(400);
const visiblesBusqueda = await pageFlujo.locator('#preparadosGrid .preparado-item:not(.is-hidden)').count();
reporte.push({ prueba: 'busqueda-home', visiblesBusqueda, url: pageFlujo.url() });

await pageFlujo.fill('#searchPreparados', '');
await pageFlujo.click('.filter-btn[data-filter="cosmetica"]');
await pageFlujo.waitForTimeout(200);
const visiblesCosmetica = await pageFlujo.locator('#preparadosGrid .preparado-item:not(.is-hidden)').count();
reporte.push({ prueba: 'filtro-cosmetica', visiblesCosmetica });

await pageFlujo.locator('.btn-ver-mas').first().click();
await pageFlujo.waitForTimeout(200);
const modalAbierto = await pageFlujo.locator('#modalVerMas.is-open').count();
reporte.push({ prueba: 'modal-ver-mas', modalAbierto });
await pageFlujo.keyboard.press('Escape');

await pageFlujo.setViewportSize({ width: 390, height: 844 });
await pageFlujo.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await pageFlujo.click('.nav-toggle');
const menuAbierto = await pageFlujo.locator('.nav-sitio.is-open').count();
reporte.push({ prueba: 'menu-mobile', menuAbierto });

await contextHora.close();
await browser.close();

const resumen = {
  totalPaginas: reporte.filter((item) => item.ruta).length,
  conHallazgos: reporte.filter((item) => item.hallazgos?.length),
  pruebas: reporte.filter((item) => item.prueba),
};
fs.writeFileSync(path.join(OUT, 'reporte.json'), JSON.stringify({ resumen, reporte }, null, 2));
console.log(JSON.stringify(resumen, null, 2));
