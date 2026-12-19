import { getCollection, type CollectionEntry } from 'astro:content';

export type Taller = CollectionEntry<'talleres'>;

const fmt = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const fmtDia = new Intl.DateTimeFormat('es-ES', { day: 'numeric', timeZone: 'UTC' });
const fmtDiaMes = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', timeZone: 'UTC' });

/** «7 de abril de 2019» o «10 y 11 de diciembre de 2026» */
export function fechaTexto(t: Taller): string {
  const { fecha, fechaFin } = t.data;
  if (!fechaFin) return fmt.format(fecha);
  const mismoMes = fecha.getUTCMonth() === fechaFin.getUTCMonth() && fecha.getUTCFullYear() === fechaFin.getUTCFullYear();
  const dias = Math.round((fechaFin.getTime() - fecha.getTime()) / 86_400_000);
  const union = dias === 1 ? ' y ' : ' al ';
  return mismoMes
    ? `${fmtDia.format(fecha)}${union}${fmt.format(fechaFin)}`
    : `${fmtDiaMes.format(fecha)}${union}${fmt.format(fechaFin)}`;
}

export const esFuturo = (t: Taller) => t.data.estado !== 'pasado';

/** Todos los talleres, del más reciente al más antiguo. */
export async function todosLosTalleres(): Promise<Taller[]> {
  const lista = await getCollection('talleres');
  return lista.sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
}

/** Temporada de talleres (septiembre a julio): «2022-2023». */
export function temporada(t: Taller): string {
  const y = t.data.fecha.getUTCFullYear();
  const inicio = t.data.fecha.getUTCMonth() >= 7 ? y : y - 1;
  return `${inicio}-${inicio + 1}`;
}
