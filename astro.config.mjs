// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Web estática: `npm run build` genera `dist/`, que se sube por SFTP a IONOS.
export default defineConfig({
  site: 'https://www.ogiterapia.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [react(), sitemap()],
});
