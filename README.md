# Farmacia Vignolo Web

Sitio estático de Farmacia Vignolo, hecho con Astro.

La documentación está en [`docs/`](docs/README.md):

- [Estructura del proyecto](docs/estructura.md)
- [Desarrollo local](docs/desarrollo-local.md)
- [Arquitectura de deploy](docs/deploy.md)
- [Actualización de productos](docs/productos.md)
- [Qué se puede actualizar](docs/contenido-editable.md)
- [Variables y constantes](docs/constantes.md)
- [Farmacias de turno](docs/farmacias-de-turno.md)

## Arranque rápido

Usar Node 24. Desde esta carpeta:

```bash
npm install
npm run dev
```

Para comprobar y generar el sitio:

```bash
npx astro check
npx astro build
```

El resultado queda en `dist/`.
