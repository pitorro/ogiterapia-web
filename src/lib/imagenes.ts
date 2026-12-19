import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import type { FotoGaleria } from '../components/Galeria';

/** Prepara las fotos de un taller para la galería de React (miniaturas y versión grande). */
export async function fotosParaGaleria(fotos: { src: ImageMetadata; alt: string }[]): Promise<FotoGaleria[]> {
  return Promise.all(
    fotos.map(async ({ src, alt }) => {
      const mini = await getImage({ src, width: 560, widths: [280, 560], height: 560, fit: 'cover', format: 'webp' });
      const grande = await getImage({ src, width: Math.min(1800, src.width), format: 'webp' });
      return { miniatura: mini.src, miniaturaSrcset: mini.srcSet.attribute, grande: grande.src, alt, ancho: 560, alto: 560 };
    }),
  );
}
