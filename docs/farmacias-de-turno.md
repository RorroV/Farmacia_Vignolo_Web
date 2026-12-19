# Farmacias de turno

## Qué hacen los botones

“Farmacias de turno”, “De turno” y “Ver farmacias de turno hoy” abren el afiche del mes en una pestaña nueva.

En el build, `src/lib/turno.ts` pide el HTML de `turnoUrl` (`https://colfarsfe.org.ar/`), busca un enlace cuyo `href` contiene `Turnos` y, si no hay, uno que contiene `Afiche`. Esa URL queda escrita en el `href` de los botones.

Si COLFAR no responde o no aparece el enlace, el botón cae a `turnoUrl`, la portada.

## Por qué la URL se resuelve en el build

El PDF cambia todos los meses. Hoy, por ejemplo, el archivo se llama `Afiche-de-Turnos-Diciembre-2026.pdf`. En enero el nombre y la carpeta cambian.

El navegador no puede leer el HTML de COLFAR: son orígenes distintos y COLFAR no envía `Access-Control-Allow-Origin`. El build sí puede pedirlo desde Node.

La URL resuelta queda en el HTML publicado. El visitante recibe un enlace normal. No hay consulta en vivo al hacer clic.

## Caché

El `Map` de `turno.ts` vive solo en el proceso de Node que arma las páginas. Guarda la URL ya resuelta para no pedir COLFAR una vez por cada componente. Se borra al terminar `astro build` o al reiniciar `astro dev`.

No hay `localStorage` ni service worker para este enlace. El dato que importa en producción es la URL escrita en el HTML.

## Rebuild de los días 1, 3, 8 y 15

Como el afiche cambia de mes, el HTML publicado tiene que volver a construirse. El workflow `.github/workflows/rebuild-turno.yml` corre a las 08:00 de Argentina los días 1, 3, 8 y 15 de cada mes, y también se puede lanzar a mano.

En cada corrida:

1. Hace `astro check` y `astro build`, y en ese build vuelve a buscar el afiche vigente.
2. Escribe la fecha y la URL encontrada en `.github/turno-rebuild.txt`.
3. Hace commit y push a `master`.

Los días 3, 8 y 15 vuelven a buscar el afiche por si COLFAR lo publicó después del día 1, o si el enlace cambió más adelante en el mes.

Ese commit dispara un build nuevo solo si hay un hosting conectado a `master` que publique en cada push. El workflow empieza a correr cuando el archivo ya está en `master`.

## Cómo cambiar el origen

Si COLFAR cambia de dominio o de página de turnos, editar `turnoUrl` en `datos.json`, construir y publicar.
