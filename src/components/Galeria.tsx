import { useCallback, useEffect, useRef, useState } from 'react';

export interface FotoGaleria {
  miniatura: string;
  miniaturaSrcset: string;
  grande: string;
  alt: string;
  ancho: number;
  alto: number;
}

interface Props {
  fotos: FotoGaleria[];
  titulo: string;
}

/** Rejilla de fotos que se abren a pantalla completa en un <dialog>, con flechas y teclado. */
export default function Galeria({ fotos, titulo }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState<number | null>(null);

  const abrir = (i: number) => {
    setActual(i);
    dialogo.current?.showModal();
  };
  const cerrar = () => dialogo.current?.close();
  const mover = useCallback(
    (paso: number) => setActual((i) => (i === null ? i : (i + paso + fotos.length) % fotos.length)),
    [fotos.length],
  );

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') mover(1);
      if (e.key === 'ArrowLeft') mover(-1);
    };
    const alCerrar = () => setActual(null);
    d.addEventListener('keydown', tecla);
    d.addEventListener('close', alCerrar);
    return () => {
      d.removeEventListener('keydown', tecla);
      d.removeEventListener('close', alCerrar);
    };
  }, [mover]);

  const foto = actual === null ? null : fotos[actual];

  return (
    <>
      <ul className="galeria">
        {fotos.map((f, i) => (
          <li key={f.grande}>
            <button type="button" onClick={() => abrir(i)} aria-label={`Ampliar foto ${i + 1} de ${fotos.length}: ${f.alt}`}>
              <img src={f.miniatura} srcSet={f.miniaturaSrcset} sizes="(max-width: 720px) 50vw, 280px" alt="" loading="lazy" decoding="async" width={f.ancho} height={f.alto} />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialogo} className="visor" aria-label={`Fotos de ${titulo}`} onClick={(e) => e.target === e.currentTarget && cerrar()}>
        {foto && (
          <figure>
            <img src={foto.grande} alt={foto.alt} />
            <figcaption>
              <span>{foto.alt}</span>
              <span>{(actual ?? 0) + 1} de {fotos.length}</span>
            </figcaption>
          </figure>
        )}
        <div className="controles">
          <button type="button" onClick={() => mover(-1)}>Anterior</button>
          <button type="button" onClick={() => mover(1)}>Siguiente</button>
          <button type="button" onClick={cerrar} autoFocus>Cerrar</button>
        </div>
      </dialog>
    </>
  );
}
