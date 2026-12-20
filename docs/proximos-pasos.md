# Próximos pasos

Anotado el 20/12/2026. El rediseño sigue en la rama `ajustes-rediseno`. La rama de publicación prevista es `master`.

Estos puntos quedan pendientes. El detalle de lo que ya está escrito está en los documentos enlazados. Varios de esos textos todavía asumen GitHub Pages o un esquema viejo del CMS, así que hay que actualizarlos cuando se haga cada paso.

## 1. CMS: setear y documentar cómo se edita el contenido

Pages CMS todavía no está conectado. Existe `.pages.yml`, pero está atrasado respecto de `src/content.config.ts` y de `src/content/sitio/datos.json`.

Pendiente:

- [ ] Alinear `.pages.yml` con el esquema actual: horarios, zona horaria, teléfonos, WhatsApp visible, URL de turno, mapa, textos de páginas y la página de horarios.
- [ ] Conectar Pages CMS al repositorio `RorroV/Farmacia_Vignolo_Web`.
- [ ] Probar una edición real y confirmar que el cambio llega al sitio publicado.
- [ ] Documentar el uso para quien edite contenido: entrar, qué se puede cambiar, qué no, y cómo se publica. Hoy [contenido-editable.md](contenido-editable.md) y [deploy.md](deploy.md) solo dicen que el esquema está incompleto.

## 2. Dominio en Cloudflare y GitHub conectado a Cloudflare

Pendiente:

- [ ] Configurar `farmaciavignolo.com` en Cloudflare.
- [ ] Conectar el repositorio de GitHub a Cloudflare para que el sitio se construya y se publique desde ahí.
- [ ] Dejar el build con Node 24 y la salida `dist/`.
- [ ] Actualizar [deploy.md](deploy.md) y [dns-cloudflare-github.md](dns-cloudflare-github.md). Esos textos todavía describen la publicación en GitHub Pages.

## 3. Builds de los días 1, 3, 8 y 15

El workflow `.github/workflows/rebuild-turno.yml` ya existe. Corre a las 08:00 de Argentina esos días, vuelve a buscar el afiche de farmacias de turno y deja un commit en `master`. Ver [farmacias-de-turno.md](farmacias-de-turno.md).

Pendiente, solo si hace falta después de conectar el hosting:

- [ ] Confirmar que el workflow está en `master`. GitHub ejecuta los `schedule` desde la rama por defecto.
- [ ] Confirmar que ese commit dispara un build nuevo en Cloudflare y que el afiche publicado cambia.
- [ ] Si Cloudflare ya reconstruye solo, o si el commit del bot no dispara el deploy, ajustar el workflow.

## 4. Google Search Console

Pendiente, cuando el sitio responda en `https://farmaciavignolo.com`:

- [ ] Crear o verificar la propiedad de dominio `farmaciavignolo.com`.
- [ ] Enviar el sitemap `https://farmaciavignolo.com/sitemap-index.xml`.
- [ ] Comprobar que `robots.txt` apunta a ese sitemap.

## 5. Nombres y numeración de la documentación

Los archivos de `docs/` no tienen un orden ni un prefijo común. Hay guías de uso, planes y auditorías mezclados.

Pendiente:

- [ ] Renombrar y numerar los documentos de `docs/`.
- [ ] Actualizar el índice de [README.md](README.md) y los enlaces entre documentos.

## 6. DNS y redirecciones

La canónica es `https://farmaciavignolo.com`.

Pendiente:

- [ ] Configurar los registros DNS de `farmaciavignolo.com` en Cloudflare, según el hosting que quede conectado.
- [ ] Redirigir `www.farmaciavignolo.com` a `https://farmaciavignolo.com`, conservando la ruta.
- [ ] Redirigir `farmaciavignolo.com.ar` y `www.farmaciavignolo.com.ar` a `https://farmaciavignolo.com`, conservando la ruta.
- [ ] Comprobar HTTPS y las dos redirecciones.

[dns-cloudflare-github.md](dns-cloudflare-github.md) tiene una guía anterior, armada para GitHub Pages. Hay que rehacerla para Cloudflare antes de cargar los registros definitivos.

## Ya anotado aparte

La exportación de Instagram de la farmacia sigue en [pendiente-instagram.md](pendiente-instagram.md).
