# Plan de implementación: nueva web de ogiterapia.com

Estado: **borrador v0.1**, 19 de diciembre de 2026. Se basa en `docs/especificacion-web.md` (v0.7).

## Resumen de decisiones

| Tema | Decisión |
|---|---|
| Alojamiento | IONOS Web Hosting Business (web, dominio y correo) |
| Tecnología | Astro 7 con componentes React 19, web estática, sin CMS |
| Contenido | Un archivo Markdown por taller en `src/content/talleres/` |
| Reservas | Stripe Payment Links (tarjeta y Bizum), límite de pagos = aforo |
| Lista de espera | Formulario + script PHP en IONOS que avisa por email |
| Publicación | GitHub Actions: compila y sube por SFTP a IONOS |
| Idioma | Castellano |

Versiones comprobadas en npm el 19/12/2026: astro 7.5.2, @astrojs/react 7.1.10, react 19.3.1, sharp 0.35.6, @astrojs/sitemap 3.7.8. Astro 7 pide Node.js ≥ 22.23.4.

## 0. Lo que tiene que hacer Edu (en paralelo)

Nada de esto bloquea las fases 1 a 3; sí bloquea la 4 y la 6.

1. **Stripe**: crear la cuenta (a su nombre o del negocio, con datos fiscales), activar **Bizum** en *Configuración → Métodos de pago* y comprobar allí la comisión de Bizum.
2. **IONOS**: crear un **usuario SFTP** para la web. Los datos se guardan como secretos del repositorio en GitHub (*Settings → Secrets and variables → Actions*), nunca en el chat ni en el código.
3. **Facturación**: autónomo o empresa, nombre fiscal, NIF y dirección, para Stripe y para el aviso legal.
4. **Fotos**: elegir las publicaciones de @ogiterapia para la portada y para el taller de diciembre de 2026, y pasar los enlaces o las fotos originales.

## 1. Esqueleto del proyecto ✅ (19/12/2026)

- Crear el proyecto Astro con la integración de React, `sharp` para imágenes y `@astrojs/sitemap`.
- Estilos: variables de color y tipografía de la hoja de mano actual (granate `#4a1815`, cian `#56c7d7`, grafito `#393536`, papel `#e9e9e9`; Bricolage Grotesque y Literata), con modo oscuro. Fuentes alojadas en la propia web en lugar de Google Fonts (menos peticiones a terceros y sin datos personales a Google).
- Componentes base: `Cabecera`, `Pie` (Instagram y edu@ogiterapia.com), `Layout` con metadatos SEO y Open Graph.
- `CLAUDE.md` con cómo añadir un taller y cómo publicar.
- GitHub Action de comprobación en cada rama: instala, compila y falla si hay errores.

**Comprobación**: `npm run build` sin errores; la web vacía se ve en el navegador local.

## 2. Contenido y migración ✅ (19/12/2026)

Hecho: 10 fichas (9 de la web antigua, con dos parejas anuncio + crónica unidas, y la de diciembre de 2026), 6 hojas en PDF, la hoja de diciembre en HTML en `/talleres/pan-en-casa-con-masa-madre-diciembre-2026/hoja/`, colaboradores Basquery y Amasarte Labea, y páginas básicas de listado y ficha. Pendiente: fotos del taller de diciembre (Instagram) y el logo de Basquery.

- **Colección `talleres`** con esquema validado (Zod): `titulo`, `fechas`, `horario`, `lugar`, `colaborador`, `precio`, `plazas`, `estado` (`abierto` | `completo` | `pasado`), `enlace_pago`, `portada`, `fotos`, `hoja` (página o PDF), `resumen`.
- **Migrar las 14 entradas** de `migracion/wordpress/`:
  - Las 11 entradas de talleres (anuncios y crónicas) pasan a fichas de talleres pasados, **con el mismo slug** que en WordPress, así la dirección `/talleres/<slug>` se conserva. Cuando un anuncio y una crónica son del mismo taller (por ejemplo, el anuncio del 5 de mayo de 2019 y la crónica del pan rústico), se unen en una ficha y la otra dirección redirige a ella.
  - Los 3 calendarios (2020, 2022, 2023) no son talleres: se usan como fuente de fechas y datos y se redirigen a `/talleres/`.
  - ~~Las 6 hojas de mano en PDF se enlazan desde su taller.~~ Quitado el 20/12/2026: las hojas no se descargan.
- **Taller de diciembre de 2026** (pan con masa madre, Amasarte Labea): ficha nueva y su hoja de mano migrada desde `pitorro/talleres-ogiterapia` como página HTML con su PDF.
- **Colaboradores**: Basquery y Amasarte Labea (logos y enlaces), como bloque en la portada.
- Revisar a mano cada ficha migrada (fechas, textos y fotos).

**Comprobación**: la compilación valida todas las fichas contra el esquema; están todas las entradas de talleres antiguas (unidas cuando toca) más la de diciembre de 2026, y todas tienen portada.

## 3. Páginas y diseño ✅ (19/12/2026)

Hecho: fichas sin precio en los talleres pasados, con bloque de reserva según el estado, visor de fotos en React y datos `Event`; /sobre/, /condiciones/, /aviso-legal/ y /privacidad/ como borradores (los datos fiscales salen marcados como pendientes); favicon y `robots.txt`.

Diseño (20/12/2026): tras descartar el primer diseño (el sol del logo a lo grande), se hicieron dos propuestas en ramas aparte: A, «baldosas», con Pimpinella como referencia, y B, «obrador de noche», con Kaleida como referencia. Edu eligió la A: marca «ogiterapia» gigante en Instrument Serif, baldosas de texto en cian, granate y harina junto a carruseles de fotos, preguntas en acordeón y botón flotante «Próximas fechas»; tipografías Instrument Serif, Instrument Sans y DM Mono. La B queda en la rama local `propuesta-b-kaleida` por si se quiere rescatar algo. Revisión de UX (20/12/2026): en la portada, una foto al azar por baldosa que se mantiene durante la visita (en lugar de carruseles); en cada ficha, hasta cuatro fotos en el carrusel y el resto en la galería, sin repetir; el botón flotante aparece al bajar y se esconde cuando se ve el bloque de reserva o de próximas fechas, o el pie; próximas fechas con fecha, lugar, precio, estado y botón de reserva o lista de espera; zonas táctiles de 44 px; fotos del taller de diciembre de 2026. Lighthouse en móvil de la portada: 96, 100, 100, 100. Pendiente de Edu: revisar textos y dar los datos fiscales.

- **Portada**: presentación, próximo taller (o «Próximamente»), últimos talleres, galería y colaboradores.
- **/talleres/**: próximos arriba y talleres anteriores por temporada (se quitaron y se recuperaron el 20/12/2026). En el ordenador, el logotipo de la portada se limita por la altura para que la primera fila de baldosas se vea entera.
- **Ficha de taller**: datos, fotos (galería en React, con carga diferida), botón de reserva según el estado, enlace a la hoja.
- **Hoja de mano**: plantilla que reproduce el formato actual, imprimible.
- **/sobre/**: texto propuesto por Claude a partir del tono de las entradas antiguas, para que lo revise Edu.
- **/condiciones/**: condiciones de reserva y cancelación reescritas (borrador para que Edu lo revise; el de 2018 menciona otra tienda).
- **/aviso-legal/**, **/privacidad/**: borradores con los datos fiscales de Edu. Sin cookies no técnicas, así que sin banner.
- Datos estructurados `Event` en cada taller, sitemap y `robots.txt`.
- Revisión de diseño y accesibilidad con los skills `ui-design-review:ui-review` y `design:accessibility-review`, y capturas en móvil y ordenador.

**Comprobación**: Lighthouse ≥ 90 en rendimiento, accesibilidad y SEO en móvil; ningún fallo grave de accesibilidad.

## 4. Reservas y lista de espera

- **Stripe** (lo prepara Edu con ayuda, o Claude con instrucciones paso a paso):
  - Un producto por taller, precio fijo, **cantidad 1**.
  - Payment Link con «Limitar el número de pagos» = aforo, mensaje personalizado cuando se desactiva («Taller completo: apúntate a la lista de espera en ogiterapia.com»), campos de teléfono, casilla de aceptación de condiciones con enlace a `/condiciones/`, y redirección tras el pago a `/reserva/ok/`.
  - Bizum, tarjeta, Apple Pay y Google Pay activados.
  - Primero en **modo de pruebas**.
- **Web**: la ficha muestra «Reservar» (enlace de Stripe) si el estado es `abierto`, y el formulario de lista de espera si es `completo`.
- **Lista de espera** (`public/api/lista-espera.php`, se publica tal cual):
  - Recibe nombre, email, teléfono, taller y aceptación de privacidad.
  - Protección contra spam: campo trampa oculto y tiempo mínimo de envío.
  - Envía un email a edu@ogiterapia.com y una confirmación a la persona.
  - Guarda una línea en un CSV **fuera de la carpeta pública**.
  - Vuelve a la ficha con un mensaje de «Te avisaremos si queda una plaza».
- **Procedimiento cuando alguien cancela** (en `CLAUDE.md` y en un README para Edu): devolver en Stripe, subir en uno el límite del enlace y avisar al primero de la lista.

**Comprobación**: en modo de pruebas, pagar con tarjeta de prueba y con Bizum de prueba; al llegar al límite el enlace se desactiva; el formulario de espera manda los dos emails y guarda la línea.

## 5. Publicación en IONOS

Preparado (20/12/2026): `.github/workflows/pruebas.yml` sube cada push de la rama de trabajo a la carpeta `nueva-web` (variable `SFTP_DIR`) del alojamiento, con `robots.txt` y cabecera `noindex`. Se niega a subir a la raíz o a una carpeta con WordPress. Falta que Edu cree el subdominio nueva.ogiterapia.com y los secretos SFTP_HOST, SFTP_USER y SFTP_PASSWORD.

- **Copia de seguridad** antes de tocar nada: todo el espacio web actual (WordPress) por SFTP, la base de datos (exportación desde el panel de IONOS) y una captura de la zona DNS.
- **Carpeta de pruebas**: la Action publica primero en una carpeta nueva del espacio web enlazada a un subdominio de prueba (por ejemplo `nueva.ogiterapia.com`), sin tocar WordPress.
- **GitHub Action de publicación** al subir a `main`: instala, compila y sube con `lftp mirror` por SFTP solo lo que cambia. Usuario, contraseña o clave y carpeta destino en secretos de GitHub.
- Comprobar en IONOS: PHP activo, `.htaccess` permitido y certificado SSL para el subdominio de prueba.

**Comprobación**: un cambio en `main` aparece en `nueva.ogiterapia.com` en pocos minutos; el script PHP funciona allí.

## 6. Lanzamiento

1. Edu revisa la web en el subdominio de prueba y da el visto bueno a textos, condiciones y legales.
2. Stripe en **modo real** y enlaces reales en las fichas.
3. En el panel de IONOS, apuntar `ogiterapia.com` y `www` a la carpeta de la web nueva y la Action a esa carpeta. **No se tocan los registros de correo.**
4. `.htaccess` con redirecciones 301: `www` ↔ sin `www` (una sola versión), HTTPS obligatorio, calendarios y otras URL antiguas de WordPress (`/wp-content/uploads/...pdf` a la ficha del taller, `/feed`, etc.) a su nueva dirección.
5. `talleres.ogiterapia.com`: en el DNS de IONOS deja de apuntar a Netlify y pasa a una carpeta de IONOS con un `.htaccess` que redirige a la hoja migrada.
6. Enviar el sitemap a Google Search Console (opcional).
7. Tras unas semanas sin problemas: retirar WordPress del espacio web (la copia de seguridad se guarda) y el sitio de Netlify.

**Comprobación**: criterios de aceptación de la sección 10 de la especificación; correo de edu@ogiterapia.com enviando y recibiendo después del cambio.

## Orden y dependencias

```
1 Esqueleto ─► 2 Contenido ─► 3 Páginas ─┐
                                         ├─► 5 Publicación (pruebas) ─► 6 Lanzamiento
0 Edu: Stripe, SFTP, facturación ─► 4 Reservas ┘
```

Las fases 1 a 3 se pueden hacer ya. La 4 necesita la cuenta de Stripe, la 5 el usuario SFTP y la 6 los datos fiscales y el visto bueno de Edu.

## Riesgos

- **Bizum en Payment Links**: Stripe lo anuncia desde mayo de 2026, pero hay que verlo funcionar en modo de pruebas antes de prometerlo en la web.
- **Plan de IONOS**: confirmar PHP, `.htaccess`, SFTP y SSL en subdominios antes de la fase 5.
- **Correo**: cualquier error en el DNS podría cortar el correo. Solo se tocan los registros de la web y se guarda una captura antes.
- **Plazas**: el contador de la web no es en tiempo real; la ficha puede decir «Reservar» unos minutos después de llenarse, pero Stripe ya no dejará pagar.
