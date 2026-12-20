# Pendiente: publicaciones de Instagram

**Estado:** a la espera de que la farmacia exporte sus datos. Anotado el 19/12/2026.

La cuenta [@farmaciavignolo](https://www.instagram.com/farmaciavignolo/) publica información de productos y preparados que sirve para completar el catálogo y las notas del sitio. La forma elegida es que la farmacia exporte sus propias publicaciones.

## Qué tiene que hacer la farmacia

Lo hace quien tenga acceso a la cuenta de la farmacia. Los nombres de los menús pueden variar según la versión de la aplicación.

1. Entrar a Instagram con la cuenta **@farmaciavignolo**.
2. Ir a **Configuración** → **Centro de cuentas** → **Tu información y permisos** → **Descargar tu información** (puede figurar como **Exportar tu información**).
3. Elegir la cuenta de Instagram de la farmacia y la opción de descargar **solo una parte** de la información.
4. Marcar únicamente **Publicaciones** (puede figurar dentro de "Contenido"), que incluye los reels si aparecen juntos.
5. Elegir estas opciones:
   - Destino: descargar al dispositivo
   - Formato: **JSON**
   - Intervalo de fechas: **desde el principio** (todo)
   - Calidad del contenido multimedia: **alta**
6. Confirmar. Instagram avisa cuando el archivo está listo; puede tardar horas o días.
7. Descargar el ZIP y pasarlo completo, sin descomprimir.

**No marcar mensajes, contactos, seguidores ni actividad.** No hacen falta y tienen datos personales de clientes.

## Qué hacer cuando llegue el archivo

- [ ] Guardarlo fuera del repositorio. No se sube a GitHub.
- [ ] Comprobar que trae solo publicaciones, con texto, fecha y fotos.
- [ ] Cruzar los textos con los 71 productos de `src/content/productos/`.
- [ ] Armar una lista con tres grupos: datos nuevos de productos existentes, productos que faltan en el catálogo y temas útiles para las notas.
- [ ] Marcar las fotos que sirvan para los productos que hoy usan una foto genérica.
- [ ] **Hacer revisar por la farmacia** todo lo que hable de composición, usos o medicamentos antes de publicarlo.
- [ ] Recién después, actualizar los JSON. Ver [productos.md](productos.md).

## Dudas que el archivo puede ayudar a resolver

- Aceite de argán y garcinia cambogia: el rediseño trae sus fotos, pero no están en el catálogo.
- Sérum DMAE: la placa dice "ADN vegetal y aceite de argán" y el campo `activos` dice "DMAE puro, tensores vegetales".
- Textos de las cuatro notas de `src/content/articulos/`.

## Opciones descartadas por ahora

- **Entrar con una cuenta personal y copiar los posts de forma automática.** Instagram [no permite la recolección automatizada sin autorización](https://help.instagram.com/740480200552298), y el riesgo es para la cuenta que se usa.
- **API oficial.** Sirve si más adelante se quiere mostrar las publicaciones nuevas en el sitio. La cuenta de la farmacia tiene que ser [profesional](https://developers.facebook.com/documentation/instagram-platform/overview) y autorizar el acceso.
