import { useEffect, useRef, useState } from 'react';

export interface FotoCarrusel {
  src: string;
  srcset: string;
  alt: string;
  ancho: number;
  alto: number;
}

interface Props {
  fotos: FotoCarrusel[];
  etiqueta: string;
  sizes?: string;
  prioridad?: boolean;
}

const Flecha = ({ izquierda }: { izquierda?: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: izquierda ? 'scaleX(-1)' : undefined }}>
    <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Carrusel de fotos que llena su baldosa: deslizar, flechas y puntos. Sin JavaScript se desliza igual. */
export default function Carrusel({ fotos, etiqueta, sizes = '(max-width: 760px) 100vw, 50vw', prioridad = false }: Props) {
  const pista = useRef<HTMLUListElement>(null);
  const [actual, setActual] = useState(0);

  useEffect(() => {
    const p = pista.current;
    if (!p) return;
    const alMover = () => setActual(Math.round(p.scrollLeft / p.clientWidth));
    p.addEventListener('scroll', alMover, { passive: true });
    return () => p.removeEventListener('scroll', alMover);
  }, []);

  const ir = (i: number) => {
    const p = pista.current;
    if (!p) return;
    const destino = (i + fotos.length) % fotos.length;
    p.scrollTo({ left: destino * p.clientWidth, behavior: 'smooth' });
  };

  const varias = fotos.length > 1;

  return (
    <div className="carrusel" role="region" aria-roledescription="carrusel" aria-label={etiqueta}>
      <ul className="pista" ref={pista} tabIndex={varias ? 0 : undefined}>
        {fotos.map((f, i) => (
          <li key={f.src} aria-label={varias ? `${i + 1} de ${fotos.length}` : undefined}>
            <img
              src={f.src}
              srcSet={f.srcset}
              sizes={sizes}
              alt={f.alt}
              width={f.ancho}
              height={f.alto}
              loading={prioridad && i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </li>
        ))}
      </ul>
      {varias && (
        <>
          <button type="button" className="flecha ant" onClick={() => ir(actual - 1)} aria-label="Foto anterior"><Flecha izquierda /></button>
          <button type="button" className="flecha sig" onClick={() => ir(actual + 1)} aria-label="Foto siguiente"><Flecha /></button>
          <ul className="puntos">
            {fotos.map((f, i) => (
              <li key={f.src}>
                <button type="button" onClick={() => ir(i)} aria-label={`Ver foto ${i + 1}`} aria-current={i === actual ? 'true' : undefined} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
