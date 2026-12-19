// Direcciones de la web antigua (WordPress) que no tienen ficha propia.
// Las de talleres unidos están en el campo `redirigeDesde` de cada ficha.
// Se usan para generar el .htaccess en la fase de lanzamiento.
export const REDIRECCIONES_EXTRA: Record<string, string> = {
  '/talleres/calendario-de-talleres-2020/': '/talleres/',
  '/talleres/calendario-de-talleres-2022/': '/talleres/',
  '/talleres/calendario-de-talleres-2023/': '/talleres/',
};
