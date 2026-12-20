import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const categorias = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categorias' }),
  schema: ({ image }) => z.object({
    slug: z.string(),
    nombreBurbuja: z.string(),
    nombreFiltroHome: z.string(),
    nombreFiltroPreparados: z.string(),
    nombreMenu: z.string().nullable(),
    icono: z.string(),
    orden: z.number().int().positive(),
    titulo: z.string(),
    descripcion: z.string(),
    imagen: image().optional(),
    imagenAlt: z.string().optional(),
    guia: z.string().optional(),
    tambien: z.array(z.string()).optional(),
  }),
});

const productos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/productos' }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      categoria: reference('categorias'),
      titulo: z.string(),
      subtitulo: z.string(),
      tituloCorto: z.string().optional(),
      subtituloCorto: z.string().optional(),
      textoCorto: z.string().optional(),
      descripcion: z.string(),
      activos: z.string(),
      presentacion: z.string(),
      badge: z.string(),
      badgeEstilo: z.string(),
      destacado: z.boolean(),
      publicado: z.boolean(),
      imagenTarjeta: image(),
      fondoTarjeta: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
      imagenFicha: image().optional(),
      seoTitulo: z.string(),
      seoDescripcion: z.string(),
    }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/paginas' }),
  schema: z.object({
    id: z.string(),
    tituloSeo: z.string(),
    descripcionSeo: z.string(),
    keywordsSeo: z.string(),
  }).catchall(z.any()),
});

const temas = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/temas' }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      slug: z.string(),
      orden: z.number().int().positive(),
      tituloSeo: z.string(),
      descripcionSeo: z.string(),
      keywordsSeo: z.string(),
      breadcrumb: z.string(),
      h1: z.string(),
      headerTexto: z.string(),
      imagen: image(),
      imagenAlt: z.string(),
      secciones: z.array(
        z.object({
          titulo: z.string(),
          parrafos: z.array(z.string()),
        }),
      ),
      listaTitulo: z.string(),
      lista: z.array(z.string()),
      catalogoHref: z.string(),
      catalogoCta: z.string(),
      aviso: z.string(),
      whatsappTexto: z.string(),
    }),
});

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/articulos' }),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      titulo: z.string(),
      descripcion: z.string(),
      imagen: image(),
      imagenAlt: z.string(),
      badge: z.string(),
      badgeEstilo: z.string(),
      linea: reference('categorias'),
      borrador: z.boolean(),
      secciones: z.array(
        z.object({
          titulo: z.string(),
          parrafos: z.array(z.string()),
        }),
      ),
      whatsappTexto: z.string(),
      orden: z.number().int().positive(),
    }),
});

const sitio = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/sitio' }),
  schema: z.object({
    nombre: z.string(),
    slogan: z.string(),
    zonaHoraria: z.string(),
    horarios: z.object({
      lunes: z.array(z.object({ desde: z.string(), hasta: z.string() })),
      martes: z.array(z.object({ desde: z.string(), hasta: z.string() })),
      miercoles: z.array(z.object({ desde: z.string(), hasta: z.string() })),
      jueves: z.array(z.object({ desde: z.string(), hasta: z.string() })),
      viernes: z.array(z.object({ desde: z.string(), hasta: z.string() })),
      sabado: z.array(z.object({ desde: z.string(), hasta: z.string() })),
      domingo: z.array(z.object({ desde: z.string(), hasta: z.string() })),
    }),
    direccionCorta: z.string(),
    direccionLarga: z.string(),
    mapsUrl: z.string(),
    mapsEmbed: z.string(),
    telefonoVisible: z.string(),
    telefonoTel: z.string(),
    whatsappVisible: z.string(),
    whatsappNumero: z.string(),
    turnoUrl: z.string(),
    email: z.string(),
    instagram: z.string(),
    facebookHome: z.string(),
    facebookInternas: z.string(),
    matricula: z.string(),
    farmaceutica: z.string(),
    recetaWhatsappTexto: z.string(),
  }),
});

export const collections = { categorias, productos, paginas, articulos, temas, sitio };
