# ogiterapia-web

Web de ogiterapia.com: talleres de pan y masa madre de Edu. Castellano.

## Documentos

- `docs/especificacion-web.md`: qué debe hacer la web y decisiones tomadas. Consúltala antes de cambiar comportamiento.
- `docs/plan-implementacion.md`: fases y estado del trabajo.
- `migracion/wordpress/`: copia de las entradas de la web antigua (fuente para migrar; no se publica).

## Tecnología

- Astro 7 con componentes React 19, salida **estática** (`dist/`). Node.js ≥ 22.23.4.
- Sin CMS: el contenido son archivos en el repositorio y lo edita Claude cuando Edu lo pide.
- Alojamiento en **IONOS Web Hosting Business** (Apache + PHP). No hay funciones de servidor de Node: cualquier lógica de servidor es PHP dentro de `public/`.
- Reservas con **Stripe Payment Links** (tarjeta y Bizum); la lista de espera es un formulario PHP.

## Comandos

- `npm run dev`: servidor local.
- `npm run check`: comprobación de tipos y de Astro.
- `npm run build`: genera `dist/`. Debe terminar sin errores antes de subir a `main`.

## Estilo

- Identidad visual en `src/styles/global.css` (colores y tipografías de ogiterapia). Usa las variables CSS, no colores sueltos.
- Fuentes alojadas en la web (Fontsource), sin Google Fonts.
- Primero el móvil. Accesibilidad WCAG 2.1 AA: contraste, texto alternativo, foco visible.
- Textos para el público en castellano, tono cercano como el de las entradas antiguas.

## Reglas

- Nunca guardes claves (Stripe, SFTP) en el repositorio: van en secretos de GitHub o en el servidor fuera de la carpeta pública.
- No toques nada del correo de edu@ogiterapia.com ni de sus registros DNS.
