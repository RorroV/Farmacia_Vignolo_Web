# DNS en Cloudflare y publicación en GitHub

La canónica del sitio es `https://farmaciavignolo.com`. `www.farmaciavignolo.com` tiene que redirigir a esa dirección.

El dominio ya usa los nameservers de Cloudflare:

- `itzel.ns.cloudflare.com`
- `jermaine.ns.cloudflare.com`

Al 19 de diciembre de 2026 todavía no hay registros A ni AAAA, y `www` no existe. El sitio todavía no está publicado.

GitHub pide cargar el dominio en el repositorio **antes** de apuntar el DNS. Si el DNS apunta a Pages y el dominio no está cargado en GitHub, otra persona podría usarlo.

## 1. Publicar el sitio en GitHub Pages

Hoy el repositorio construye el sitio, pero no lo publica. El workflow `.github/workflows/rebuild-turno.yml` solo regenera el afiche de turno.

1. Entrá a `https://github.com/RorroV/Farmacia_Vignolo_Web`.
2. Andá a **Settings → Pages**.
3. En **Build and deployment**, elegí **GitHub Actions** como fuente.
4. Hace falta un workflow que construya con Node 24 y publique la carpeta `dist/`. Hasta que ese workflow exista y corra, Pages no tiene nada para servir.

La URL provisoria, si Pages queda activo sin dominio propio, sería `https://rorrov.github.io/Farmacia_Vignolo_Web/`. Con dominio propio el sitio se sirve en la raíz: `https://farmaciavignolo.com/`.

## 2. Cargar el dominio en GitHub

1. En **Settings → Pages → Custom domain**, escribí `farmaciavignolo.com` y guardá.
2. Esperá el chequeo de DNS. Al principio puede fallar, porque todavía no están los registros.
3. Cuando GitHub emita el certificado, marcá **Enforce HTTPS**. Puede tardar hasta 24 horas en habilitarse.

No cargues `www.farmaciavignolo.com` como dominio principal. El principal tiene que ser `farmaciavignolo.com`, así GitHub redirige `www` hacia ahí.

Conviene verificar el dominio en GitHub, en la cuenta `RorroV`, para que otro usuario no pueda reclamarlo.

## 3. Registros DNS en Cloudflare

En Cloudflare: **farmaciavignolo.com → DNS → Records**.

Dejá estos registros en **DNS only** (nube gris). Si quedan en proxy naranja antes de que GitHub emita el certificado, HTTPS puede fallar.

### Dominio raíz

Cuatro registros `A`, nombre `@`:

| Tipo | Nombre | Valor | Proxy |
| --- | --- | --- | --- |
| A | `@` | `185.199.108.153` | DNS only |
| A | `@` | `185.199.109.153` | DNS only |
| A | `@` | `185.199.110.153` | DNS only |
| A | `@` | `185.199.111.153` | DNS only |

Opcional, IPv6. Si los cargás, dejá también los `A`:

| Tipo | Nombre | Valor | Proxy |
| --- | --- | --- | --- |
| AAAA | `@` | `2606:50c0:8000::153` | DNS only |
| AAAA | `@` | `2606:50c0:8001::153` | DNS only |
| AAAA | `@` | `2606:50c0:8002::153` | DNS only |
| AAAA | `@` | `2606:50c0:8003::153` | DNS only |

Si Cloudflare creó un registro por defecto en `@`, borralo.

### Subdominio www

| Tipo | Nombre | Valor | Proxy |
| --- | --- | --- | --- |
| CNAME | `www` | `rorrov.github.io` | DNS only |

El destino es `rorrov.github.io`, sin el nombre del repositorio. No apuntes `www` a `farmaciavignolo.com`: GitHub pide el CNAME hacia `*.github.io`.

No uses un registro comodín `*`.

## 4. Redirección de www a farmaciavignolo.com

Hay dos capas. Conviene tener las dos.

1. **GitHub Pages.** Si el dominio cargado es `farmaciavignolo.com` y `www` apunta a `rorrov.github.io`, GitHub redirige solo `https://www.farmaciavignolo.com` a `https://farmaciavignolo.com`.
2. **Cloudflare, por si el pedido llega antes.** En **Rules → Redirect Rules**, creá una regla:
   - Si el hostname es `www.farmaciavignolo.com`
   - Entonces redirigí a `https://farmaciavignolo.com` más la misma ruta
   - Código `301`
   - Conservá la query string

Así `https://www.farmaciavignolo.com/preparados/` termina en `https://farmaciavignolo.com/preparados/`.

En **SSL/TLS**, cuando más adelante actives el proxy naranja, usá **Full** o **Full (strict)**. No uses Flexible.

## 5. Comprobar

Cuando el DNS haya propagado:

```bash
nslookup -type=A farmaciavignolo.com
nslookup -type=CNAME www.farmaciavignolo.com
```

Tienen que aparecer las IP de GitHub Pages y el CNAME a `rorrov.github.io`.

Después abrí:

- `https://farmaciavignolo.com/`
- `https://www.farmaciavignolo.com/` → tiene que pasar a `https://farmaciavignolo.com/`
- `https://farmaciavignolo.com/sitemap-index.xml`
- `https://farmaciavignolo.com/robots.txt`

En Search Console, la propiedad puede ser el dominio `farmaciavignolo.com`. El sitemap a enviar es `https://farmaciavignolo.com/sitemap-index.xml`.

## 6. El .com.ar

`farmaciavignolo.com.ar` ya está comprado. La canónica sigue siendo `https://farmaciavignolo.com`. El `.com.ar` y `www.farmaciavignolo.com.ar` tienen que redirigir ahí, con la misma ruta.

Al 19 de diciembre de 2026 el `.com.ar` no resuelve en DNS público. Primero hay que delegarlo. Si queda en NIC.ar, usá la redirección web de ese panel hacia `https://farmaciavignolo.com`. Si lo pasás a Cloudflare, cargá la zona y creá una regla de redirección:

- Si el hostname es `farmaciavignolo.com.ar` o `www.farmaciavignolo.com.ar`
- Entonces redirigí a `https://farmaciavignolo.com` más la misma ruta
- Código `301`
- Conservá la query string

No publiques el sitio en `.com.ar` como dirección principal. Las canónicas, el sitemap y `robots.txt` usan `https://farmaciavignolo.com`.
