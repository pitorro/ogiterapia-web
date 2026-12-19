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

/** Prepara fotos recortadas a la proporción de una baldosa para el carrusel. */
export async function fotosParaCarrusel(fotos: { src: ImageMetadata; alt: string }[], ancho = 1100, alto = 1020) {
  return Promise.all(
    fotos.map(async ({ src, alt }) => {
      const img = await getImage({ src, width: ancho, height: alto, widths: [Math.round(ancho / 2), ancho], fit: 'cover', format: 'webp' });
      return { src: img.src, srcset: img.srcSet.attribute, alt, ancho, alto };
    }),
  );
}
