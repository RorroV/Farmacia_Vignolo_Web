import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  redirects: {
    '/Preparados.html': '/preparados/',
    '/Historia.html': '/historia/',
    '/Laboratorio.html': '/laboratorio/',
    '/Articulos.html': '/articulos/',
  },
});
