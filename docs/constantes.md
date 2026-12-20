# Variables y constantes usadas

En este proyecto “constante” cubre tres grupos: datos de configuración en JSON, valores fijos en código y tokens de estilo.

## 1. Datos de la farmacia

Archivo: `src/content/sitio/datos.json`.

Valores actuales:

| Clave | Valor |
| --- | --- |
| `nombre` | Farmacia Vignolo |
| `slogan` | La solución magistral |
| `zonaHoraria` | `America/Argentina/Buenos_Aires` |
| `horarios.lunes` a `viernes` | 08:00–12:30 y 16:00–20:00 |
| `horarios.sabado` | 09:00–13:00 |
| `horarios.domingo` | cerrado |
| `direccionCorta` | Av. General Paz 4698 - Santa Fe |
| `direccionLarga` | Av. General Paz 4698, Ciudad de Santa Fe |
| `mapsUrl` | enlace corto de Google Maps |
| `mapsEmbed` | URL del iframe de Google Maps |
| `telefonoVisible` | (0342) 4538276 |
| `telefonoTel` | +5493424538276 |
| `whatsappVisible` | +54 9 342 443-2055 |
| `whatsappNumero` | 5493424432055 |
| `turnoUrl` | https://colfarsfe.org.ar/ |
| `email` | farmaciavignolo@gmail.com |
| `instagram` | https://www.instagram.com/farmaciavignolo/ |
| `facebookHome` | https://www.facebook.com/FarmaciaVignolo |
| `facebookInternas` | Facebook alternativo |
| `matricula` | Farm. Indiana J. Vignolo • Mat. N° 32128 |
| `farmaceutica` | Farm. Indiana J. Vignolo |
| `recetaWhatsappTexto` | Hola Farmacia Vignolo! Quiero enviar una receta médica para cotización. |

`whatsappNumero` va sin `+`, espacios ni guiones, como pide `wa.me`.

El texto visible de horarios no está guardado como frase. `textoHorariosBarra()` y `textoFranjas()` lo arman a partir de `horarios`. Hoy la barra muestra:

`Lun-Vie: 8:00 a 12:30 hs y 16:00 a 20:00 hs | Sáb: 9:00 a 13:00 hs`

Ese texto usa solo lunes y sábado. Si un día de semana tuviera otro horario, la barra seguiría mostrando el de lunes.

## 2. Textos de estado y de WhatsApp

En `src/content/paginas/home.json`:

- `abiertoEtiqueta`: Abierto ahora
- `cerradoEtiqueta`: Cerrado ahora
- `navTurno`: Farmacias de turno

Mensajes de WhatsApp por página, también en los JSON de páginas:

- Inicio: `whatsappFloatTexto`, `whatsappTooltip`
- Preparados: `sinResultadosWhatsapp`, `whatsappFloatTexto`, `whatsappTooltip`
- Laboratorio: `s1CtaConsultaTexto`, `s4Whatsapp`, textos del flotante
- Historia y artículos: textos del flotante
- Cada artículo: `whatsappTexto`

Mensaje de consulta de un preparado, fijo en `src/lib/whatsapp.ts`:

```
Hola Farmacia Vignolo! Quisiera consultar sobre el preparado: *<titulo>* (<badge>). ¿Podrían brindarme información y disponibilidad?
```

La URL queda:

```
https://wa.me/<whatsappNumero>?text=<mensaje codificado>
```

Si no hay texto, queda `https://wa.me/<whatsappNumero>`.

## 3. Constantes de código

### Catálogo

`src/lib/catalogo.ts`:

- `ordenCatalogo`: lista de 71 ids que define el orden en `/preparados/`.
- Un id ausente recibe índice `999` y queda al final.

`src/islands/CatalogFilters.tsx`:

- `STOPWORDS`: `de`, `la`, `el`, `los`, `las`, `un`, `una`, `y`, `en`, `del`, `al`, `para`, `con`, `por`
- La búsqueda ignora tildes y exige que cada palabra útil aparezca en el texto de la tarjeta.

### Horario

`src/lib/horarios.ts`:

- Mapa de días en inglés (`Monday` → `lunes`, etc.), porque `Intl` entrega el día en inglés.
- Una franja abre en `desde` inclusive y cierra en `hasta` exclusive. A las 13:00 del sábado ya figura cerrado.
- El reloj usa `zonaHoraria`, no la zona del visitante si fuera otra.

`src/scripts/sitio.ts`:

- El estado se recalcula al cargar y cada `60_000` ms.

### Farmacias de turno

`turnoUrl` de `datos.json` es la portada de COLFAR. En el build, `src/lib/turno.ts` busca ahí el enlace con `Turnos` o `Afiche` y esa URL queda en los botones. El `Map` en memoria dura solo el proceso de Node. El rebuild de los días 1, 3, 8 y 15 está en `.github/workflows/rebuild-turno.yml`. El detalle está en [farmacias-de-turno.md](farmacias-de-turno.md).

### Astro

`astro.config.mjs`:

- `site: 'https://farmaciavignolo.com'`
- `output: 'static'`
- `trailingSlash: 'always'`
- redirecciones de las URL `.html` viejas
- sitemap, sin las copias `.html`

### Importador

`scripts/importar-catalogo-actual/importar.mjs`:

- Espera exactamente 71 productos en `catalogo.json`.

## 4. Tokens de estilo

`src/styles/estilos.css`, bloque `:root`:

| Token | Valor |
| --- | --- |
| `--fondo` | `#F3EEE5` |
| `--hero` | `#F7F3EC` |
| `--oliva` | `#6E5B23` |
| `--tinta` | `#2F2B22` |
| `--whatsapp` | `#0E9F5E` |
| `--whatsapp-oscuro` | `#0E7F4E` |
| `--barra` | `#36312A` |
| `--crema` | `#EDE6D9` |
| `--linea` | `#DED4C2` |
| `--blanco` | `#FFFFFF` |
| `--suave` | `#4A4436` |
| `--muted` | `#5A564B` |
| `--oscuro` | `#12100D` |
| `--footer` | `#2F2B22` |
| `--radio` | `999px` |
| `--max` | `1320px` desde 1400px de ancho. `1140px` entre 1200 y 1399. `960px` entre 821 y 1199. En teléfono, el ancho completo |
| `--lado` | `12px` en escritorio, el mismo margen del contenedor del sitio anterior. En teléfono, `16px` |
| `--font-display` | Cinzel, Cinzel Decorative, Playfair Display |
| `--font-serif` | Playfair Display |
| `--font-body` | Alegreya |
| `--font-sans` | Plus Jakarta Sans |
| `--transicion` | `all 0.3s cubic-bezier(0.16, 1, 0.3, 1)` |

Las fuentes se descargan en el build con la API de fuentes de Astro y se sirven desde el mismo sitio.

## 5. Identificadores de listas de la home

`src/content/paginas/home.json`:

- `idsCosmetica`
- `idsVitrina`
- `idsFito`
- `youtubeId`: `VjanN5vG_2c`

Esos ids tienen que existir y estar publicados.

## 6. Valores que no son constantes de entorno

No hay variables `process.env` ni archivo `.env`. Teléfonos, horarios y URLs están en JSON o en código. El número de WhatsApp no se lee del sistema operativo ni del hosting.
