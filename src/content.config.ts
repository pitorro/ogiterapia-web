import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un taller = una carpeta en src/content/talleres/<slug>/ con index.md e img/.
// El slug es la dirección: /talleres/<slug>/ (los de la web antigua conservan el suyo).
const talleres = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/talleres', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumen: z.string().max(220),
      fecha: z.coerce.date(),
      fechaFin: z.coerce.date().optional(),
      horario: z.string().optional(),
      colaborador: reference('colaboradores').optional(),
      lugar: z.string(),
      precio: z.number().positive().optional(),
      plazas: z.number().int().positive().optional(),
      // abierto: se puede reservar · completo: lista de espera · proximamente: anunciado sin reserva · pasado
      estado: z.enum(['abierto', 'completo', 'proximamente', 'pasado']).default('pasado'),
      enlacePago: z.url().optional(),
      portada: z.object({ src: image(), alt: z.string() }).optional(),
      fotos: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      hoja: z
        .object({
          pdf: z.string().optional(), // ruta pública, p. ej. /talleres/<slug>/hoja-de-mano.pdf
          pagina: z.string().optional(), // ruta pública de la hoja en HTML
        })
        .optional(),
      // Direcciones antiguas de WordPress que deben redirigir a esta ficha
      redirigeDesde: z.array(z.string()).default([]),
    }),
});

const colaboradores = defineCollection({
  loader: file('./src/content/colaboradores/colaboradores.yaml'),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      descripcion: z.string(),
      web: z.url().optional(),
      instagram: z.url().optional(),
      logo: image().optional(),
    }),
});

export const collections = { talleres, colaboradores };
