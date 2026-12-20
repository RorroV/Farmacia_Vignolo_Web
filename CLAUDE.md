# Cómo levantar el sitio

El código está en `Farmacia_Vignolo_Web`. Los comandos se corren desde esa carpeta.

Astro 7.5.2 pide Node `>=22.23.4`. En esta máquina el valor seguro es Node 24.

## Por qué falló `npm run build`

Son dos problemas distintos.

### PowerShell

```text
No se puede cargar el archivo C:\Program Files\nodejs\npm.ps1
porque la ejecución de scripts está deshabilitada en este sistema.
```

PowerShell no deja ejecutar `npm.ps1`. El proyecto no está roto. Hay dos salidas:

1. Usar Git Bash, que es la terminal de este proyecto.
2. En PowerShell, llamar al ejecutable:

```powershell
npm.cmd run build
```

### Git Bash

```text
Node.js v22.11.0 is not supported by Astro!
Please upgrade Node.js to a supported version: ">=22.23.4"
```

La terminal estaba usando Node 22.11.0, que es el default de fnm. Esa versión es anterior al mínimo de Astro. Hay que pasar a Node 24 y recién entonces correr el build.

## Activar Node 24

En Git Bash, antes de cualquier comando del sitio:

```bash
fnm use 24
node -v
```

Tiene que mostrar una versión 24, por ejemplo `v24.22.2`.

Si fnm no responde, en esta máquina también está Node 24 de nvm:

```bash
export PATH="/c/Users/I-MAG/AppData/Roaming/nvm/v24.0.0:$PATH"
node -v
```

Tiene que mostrar `v24.0.0`.

Para dejar Node 24 como default de fnm:

```bash
fnm default 24
```

Eso vale para las terminales nuevas. La terminal que ya está abierta igual necesita `fnm use 24`.

## Primera vez

```bash
cd "/c/Mi Carpeta/proyectos/farmavignolo/Farmacia_Vignolo_Web"
fnm use 24
npm install
```

## Levantar el sitio

```bash
fnm use 24
npm run dev
```

Astro abre `http://localhost:4321/`. Si ese puerto está ocupado, usa el siguiente libre. Para fijar el puerto:

```bash
npx astro dev --port 4322
```

Páginas:

- http://localhost:4321/
- http://localhost:4321/preparados/
- http://localhost:4321/laboratorio/
- http://localhost:4321/historia/
- http://localhost:4321/articulos/

Para cortar el servidor: `Ctrl+C`.

## Comprobar y generar

```bash
fnm use 24
node -v
npm run check
npm run build
npm run preview
```

- `npm run check` valida tipos y archivos `.astro`.
- `npm run build` escribe el sitio en `dist/`.
- `npm run preview` sirve `dist/` para ver el resultado del build.

Si `node -v` sigue mostrando `v22.11.0`, el build va a volver a fallar aunque el comando esté bien escrito.
