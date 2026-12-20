import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Las notas en borrador llevan noindex y no van al sitemap. Tampoco va el fragmento del catálogo.
const carpetaNotas = new URL('./src/content/articulos/', import.meta.url);
const borradores = readdirSync(carpetaNotas)
  .filter((archivo) => archivo.endsWith('.json'))
  .map((archivo) => JSON.parse(readFileSync(new URL(archivo, carpetaNotas), 'utf8')))
  .filter((nota) => nota.borrador)
  .map((nota) => `/articulos/${nota.id}/`);

export default defineConfig({
  site: 'https://farmaciavignolo.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('.html') && !page.endsWith('/preparados/resto/') && !borradores.some((ruta) => page.endsWith(ruta)),
    }),
  ],
  redirects: {
    '/Preparados.html': '/preparados/',
    '/Historia.html': '/historia/',
    '/Laboratorio.html': '/laboratorio/',
    '/Articulos.html': '/articulos/',
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Cinzel',
      cssVariable: '--font-cinzel',
      weights: [500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Cinzel Decorative',
      cssVariable: '--font-cinzel-decorative',
      weights: [700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Playfair Display',
      cssVariable: '--font-playfair',
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      weights: [400, 500, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
      display: 'swap',
    },
    {
      provider: fontProviders.google(),
      name: 'Alegreya',
      cssVariable: '--font-alegreya',
      weights: [400, 500],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
      display: 'swap',
    },
  ],
});
