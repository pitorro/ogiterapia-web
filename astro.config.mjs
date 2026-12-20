// @ts-check
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Los talleres pasados siguen teniendo su página (para las direcciones antiguas y las hojas de mano),
// pero no salen en el mapa del sitio ni en los buscadores. Un taller sin `estado` es pasado.
const FUTURO = /^estado:\s*['"]?(abierto|completo|proximamente)/m;
const pasados = readdirSync('./src/content/talleres', { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .filter((d) => !FUTURO.test(readFileSync(`./src/content/talleres/${d.name}/index.md`, 'utf8')))
  .map((d) => `/talleres/${d.name}/`);

// Web estática: `npm run build` genera `dist/`, que se sube por SFTP a IONOS.
export default defineConfig({
  site: 'https://www.ogiterapia.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react(), sitemap({ filter: (pagina) => !pasados.some((p) => new URL(pagina).pathname.startsWith(p)) })],
});
