# Especificación: nueva web de ogiterapia.com

Estado: **borrador v0.7**, 18 de diciembre de 2026. Decidido: todo alojado en IONOS (plan **Web Hosting Business**); web estática en **React sin CMS**. Las preguntas abiertas están marcadas con **❓** y se recogen al final.

## 1. Objetivo

Sustituir la web actual por una web visual en **ogiterapia.com** que:

1. explique en pocas líneas qué hace ogiterapia (talleres de pan y masa madre) y quién está detrás;
2. muestre los talleres que vienen y los últimos realizados, con fotos;
3. dé acceso a las hojas de mano de cada taller (como la de talleres.ogiterapia.com);
4. permita **reservar plaza y pagar online**.

### Fuera de alcance en la primera versión

- Tienda de productos (masa madre, harinas, libros).
- Área privada de usuario o cuentas.
- Blog.
- Edición de contenidos por el propio Edu sin código: las actualizaciones las hace Claude cuando se le piden.

## 2. Públicos

| Público | Qué busca | Qué debe encontrar en 10 segundos |
|---|---|---|
| Quien descubre ogiterapia (Instagram, boca a boca, Google) | Saber de qué va y si le interesa | Qué es, fotos de talleres, próximo taller con fecha y precio |
| Quien ya quiere apuntarse | Reservar | Botón de reserva, plazas libres, condiciones |
| Asistente a un taller | Repasar lo aprendido | La hoja de mano de su taller, legible en el móvil e imprimible |
| Obradores y espacios colaboradores | Ver cómo se les presenta | Su logo, enlace y los talleres hechos juntos |

## 3. Mapa del sitio

```
/                           Portada
/talleres/                  Próximos talleres (sin archivo de pasados)
/talleres/<taller>/         Ficha de un taller (próximo o pasado)
/talleres/<taller>/hoja/    Hoja de mano del taller (solo lectura, sin PDF)
/sobre/                     Sobre ogiterapia y Edu
/colaboradores/             Obradores y espacios (puede ir como bloque en la portada) ❓
/reserva/ok/                Confirmación tras el pago
/condiciones/               Condiciones de reserva y cancelación
/aviso-legal/ /privacidad/ /cookies/
```

`talleres.ogiterapia.com` redirige (301) a la hoja del taller de pan de diciembre de 2026 en la web nueva, para que no se rompan los enlaces y códigos QR ya repartidos. La redirección se hace en IONOS (ver sección 8) y después se puede retirar el sitio de Netlify.

## 4. Contenido por página

### 4.1 Portada

1. **Cabecera**: logo de ogiterapia, menú (Talleres, Sobre, Contacto), Instagram y email.
2. **Presentación**: una o dos frases sobre qué es ogiterapia y una foto grande.
3. **Próximo taller**: título, fecha, lugar, precio, plazas libres y botón **Reservar**. Si no hay ninguno programado: «Próximamente» y un enlace a Instagram o al email para enterarse.
4. ~~Últimos talleres~~: **descartado (20/12/2026)**. Un listado de talleres de años atrás da sensación de abandono. Las fichas pasadas siguen existiendo para las redirecciones de WordPress, pero no se enlazan, llevan `noindex` y no van en el sitemap.
5. **Galería**: mosaico de fotos sacadas de @ogiterapia.
6. **Colaboradores**: logos (por ejemplo, Amasarte Labea).
7. **Pie**: @ogiterapia, edu@ogiterapia.com, enlaces legales.

### 4.2 Ficha de taller

- Título, fechas y horario, lugar (con enlace a mapa), precio, plazas totales y libres, duración.
- Qué se aprende, a quién va dirigido, qué hay que llevar, qué se lleva el asistente.
- Fotos del taller (galería).
- Colaborador, si lo hay.
- **Reservar** (solo si el taller es futuro y quedan plazas). Con el aforo completo: «Completo» y formulario de lista de espera.
- Enlace a la **hoja de mano** (públicas e indexables, decidido).

### 4.3 Hoja de mano

Mismo formato que la actual: legible en el móvil y con índice. **No se ofrece para descargar (decidido el 20/12/2026):** sin PDF ni enlace de descarga; los PDF antiguos quedan solo en `migracion/`. La hoja actual se migra tal cual.

### 4.4 Sobre ogiterapia

Quién es Edu, cómo enseña, por qué «ogiterapia», fotos. Texto a redactar con Edu.

## 5. Reservas y pago online

### Flujo

1. En la ficha, el usuario pulsa **Reservar** y elige el número de plazas.
2. Se abre la página de pago de **Stripe** (Payment Link): nombre, email, teléfono, aceptación de las condiciones y pago con tarjeta, Apple Pay o Google Pay.
3. Tras pagar, vuelve a `/reserva/ok/` y recibe un email de confirmación (recibo de Stripe y mensaje propio).
4. Edu recibe un aviso de cada reserva y ve la lista de asistentes por taller en el panel de Stripe.

### Requisitos (Edu, 18/12/2026)

- **Límite de plazas** por taller.
- **Lista de espera** cuando se llena, si es posible.
- **Pagos en España**, con **Bizum** si es posible, además de tarjeta.
- **Cancelaciones y devoluciones**: según las condiciones de reserva. Las devoluciones se hacen a mano desde el panel de pagos.
- **Condiciones de reserva**: hay que aceptarlas antes de pagar. Base posible: el documento «Ogiterapia: Condiciones de reserva de plaza» de Google Drive (2018), que hay que reescribir porque menciona otra tienda y su cuenta bancaria.
- Sin cuentas de usuario.

Antecedente: en una conversación anterior se miró un servicio externo que cobraba comisión por plaza; no se recuerda cuál.

### Opción elegida: Stripe + lista de espera propia (decidido)

- **Pago**: un **Payment Link de Stripe** por taller, con 1 plaza por pago. Stripe admite **Bizum en España desde mayo de 2026**, también en Payment Links (se activa en el panel), además de tarjeta, Apple Pay y Google Pay.
- **Límite de plazas**: opción «Limitar el número de pagos» del Payment Link = aforo. Al llegar al límite, Stripe desactiva el enlace y muestra un mensaje que se puede personalizar (por ejemplo: «Taller completo, apúntate a la lista de espera en ogiterapia.com»).
- **Lista de espera**: formulario en la ficha del taller cuando está completo (nombre, email, teléfono), procesado por un pequeño script PHP en IONOS que avisa a Edu por email y guarda la lista. Si alguien cancela, Edu devuelve el dinero desde Stripe, sube el límite del enlace en una plaza y avisa al primero de la lista.
- **Coste**: sin cuota ni comisión de plataforma; solo la comisión de Stripe por pago (tarifa de tarjetas europeas; la de Bizum no está publicada y hay que confirmarla en el panel de Stripe).
- **Web**: la ficha muestra «Reservar» o «Completo · Lista de espera»; el cambio lo publica Claude. Más adelante, el contador en tiempo real se puede hacer con PHP (sección 8).

### Alternativa descartada: plataforma de venta de entradas externa

Plataformas españolas como TicketRadar (anuncia 2,9 % + 0,60 € por entrada, con Bizum), Mi Ticket o BoxEntradas (anuncia Bizum y lista de espera) hacen todo (aforo, pago, emails, a veces lista de espera) a cambio de una comisión por plaza, y se enlazan o incrustan en la ficha. Menos trabajo propio, más coste por plaza y la página de pago es de la plataforma. Datos tomados de sus webs comerciales: verificar antes de decidir.

## 6. Fotos y vídeo desde Instagram

La web no depende de Instagram para funcionar.

- **Recomendado**: para cada taller, Edu elige las publicaciones de @ogiterapia que quiere mostrar (basta con pasar los enlaces o las fotos originales). Las imágenes se optimizan y se guardan en la propia web. Es rápido, fiable y no se rompe si Instagram cambia.
- **Opcional, más adelante**: un bloque con «últimas publicaciones» automático. Requiere que @ogiterapia sea una cuenta profesional (de empresa o de creador) conectada a una página de Facebook y un token de la API de Instagram que hay que renovar.

## 7. Diseño visual

- **Muy visual**: fotos grandes y protagonistas, poco texto en portada.
- Se parte de la identidad actual (sistema de diseño «OGI terapia» y hoja de mano): granate `#4a1815`, cian `#56c7d7`, grafito `#393536`, papel `#e9e9e9`; tipografías Bricolage Grotesque (títulos) y Literata (texto). En la web se usan finalmente Instrument Serif, Instrument Sans y DM Mono (propuesta A, elegida el 20/12/2026); la hoja de mano mantiene su formato.
- Primero el móvil (la mayoría llegará desde Instagram) y que funcione bien en ordenador.
- Modo oscuro, como la hoja actual.
- Accesibilidad WCAG 2.1 AA: contraste, texto alternativo en todas las fotos, navegable con teclado.

## 8. Requisitos técnicos

- **Web estática en React, sin CMS (decidido).** Se genera a partir de archivos de contenido: un archivo Markdown por taller con sus datos (fechas, precio, plazas, enlace de pago, fotos, hoja). Añadir un taller = añadir un archivo; lo hace Claude cuando Edu lo pide.
- **Herramienta propuesta: Astro con componentes React.** La interfaz se escribe en React y Astro genera HTML estático, optimiza las fotos al compilar y solo envía JavaScript donde hace falta (galería, por ejemplo). Alternativa: Next.js con exportación estática (`output: 'export'`), más «React puro» pero sin optimización de imágenes en la exportación. Se confirma en el plan.
- Si en el futuro Edu quiere editar sin Claude, se puede añadir un CMS que trabaje sobre los mismos archivos sin rehacer la web.
- **Situación actual**: ogiterapia.com (dominio, web y probablemente el correo edu@ogiterapia.com) está en **IONOS**. talleres.ogiterapia.com está en **Netlify**.
- **Alojamiento (decidido)**: **todo en IONOS**, plan **Web Hosting Business**: web, dominio y correo. Este plan incluye normalmente SFTP/SSH, PHP, Apache con `.htaccess`, bases de datos MySQL y certificado SSL. Se comprobará en el panel de IONOS al empezar.
- **Publicación**: la web se genera en GitHub y una **GitHub Action la sube por SFTP** al espacio web de IONOS cada vez que cambia `main`. Los datos de acceso SFTP se guardan como secretos del repositorio, nunca en el código. Así sigue siendo automático: Claude cambia un taller, lo sube a `main` y en unos minutos está publicado.
- **Antes de sustituir la web actual**: copia completa de lo que hay en el espacio web de IONOS (por SFTP), de la base de datos de WordPress y de la zona DNS.
- **Migración (decidido)**: de la web actual (WordPress) solo se conservan **los textos y las fotos de las entradas de talleres antiguos**, que pasan a ser fichas de talleres pasados en la nueva web. Fuente: la exportación de WordPress (Herramientas → Exportar) y la carpeta `wp-content/uploads`, o su API pública si está activa. El resto no se migra y WordPress se retira. **Hecho:** las 14 entradas, sus fotos (unos 23 MB) y 6 hojas de mano en PDF están copiadas en `migracion/wordpress/` de este repositorio. Datos útiles de esas entradas: talleres de 5 horas, 12 personas como máximo, 70 € por persona (2022-2023), casi todos en el obrador de **Basquery** (Bilbao), que debería figurar como colaborador. **A partir de 2027 (decidido el 20/12/2026):** 7 plazas por taller a 80 € por plaza, unos 12 talleres al año. Pendiente de Edu con su gestor: alta de autónomo, si los talleres llevan IVA, cómo facturar y cómo le factura el obrador su parte (Edu cobra el taller completo y paga al obrador).
- **Correo**: edu@ogiterapia.com es de IONOS (confirmado). No se toca nada del correo ni de sus registros DNS (MX, SPF, DKIM).
- **talleres.ogiterapia.com**: en el DNS de IONOS el subdominio deja de apuntar a Netlify y pasa al espacio web de IONOS, con un `.htaccess` que redirige a la hoja migrada. Hay que confirmar que el plan de IONOS admite `.htaccess` (Apache) y SSL para el subdominio.
- **Repositorio (decidido)**: uno nuevo, `pitorro/ogiterapia-web`, al que se trasladan esta especificación y las entradas copiadas.
- **Rendimiento**: imágenes en formatos modernos y tamaños adaptados; la portada carga en menos de 2,5 s en un móvil con 4G.
- **SEO**: indexable (la actual tiene `noindex`), títulos y descripciones por página, datos estructurados `Event` en cada taller y tarjetas para compartir en redes (Open Graph).
- **Analítica**: sin cookies, por ejemplo Plausible o las estadísticas de IONOS ❓, para no necesitar banner de cookies.

## 9. Legal (España)

- Aviso legal, política de privacidad (RGPD) y, si hay cookies no técnicas, política de cookies.
- Condiciones de reserva y cancelación visibles antes del pago. Hay que comprobar con una fuente fiable la excepción al derecho de desistimiento para servicios de ocio con fecha concreta.
- Datos del titular para la facturación: autónomo o empresa, NIF. ❓

## 10. Criterios de aceptación (v1)

1. La portada de ogiterapia.com muestra presentación, próximo taller, últimos talleres con fotos y galería, y se ve bien en móvil y en ordenador.
2. Hay al menos una ficha de taller pasado (pan con masa madre, diciembre de 2026) con fotos y su hoja de mano.
3. Se puede reservar y pagar un taller de prueba en modo de pruebas de Stripe y llegan los emails a cliente y a Edu.
4. Al llegar al aforo, Stripe ya no deja pagar más plazas, y la web puede marcar el taller como «Completo».
5. `talleres.ogiterapia.com` redirige a la hoja migrada.
6. La web se publica sola en IONOS al subir cambios a `main`, y el correo de edu@ogiterapia.com sigue funcionando.
7. Las páginas legales están publicadas.
8. Revisión de accesibilidad sin fallos graves.

## 11. Preguntas abiertas

1. ✅ **Reserva**: Stripe + lista de espera propia (sección 5).
2. ✅ **IONOS**: se conservan solo las entradas de talleres (ya copiadas). Pendiente para publicar: un usuario SFTP de IONOS, que se guarda como secreto en GitHub, nunca en el chat.
3. ✅ **Repositorio**: nuevo, `pitorro/ogiterapia-web`.
4. ❓ **Talleres pasados**: ¿cuáles mostrar? Para cada uno, título, fecha, lugar y fotos o publicaciones de Instagram.
5. ✅ **Hojas de mano**: públicas.
6. ✅ **Lista de espera**: sí (sección 5).
7. ✅ **Idiomas**: solo castellano (euskera, quizá más adelante).
8. ❓ **Facturación**: ¿autónomo o empresa? ¿Hace falta factura con datos fiscales?
9. ❓ **Colaboradores**: ¿página propia o bloque en la portada? ¿Qué colaboradores?
10. ✅ **Textos**: los propone Claude a partir del tono de las entradas antiguas y los revisa Edu.
