import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jar.web.id',
  // Writes /blog/x.html, so URLs from the old site keep working without a trailing slash.
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: {
    '/portfolios': '/projects',
    '/resume': '/cv',
    '/resume-printable': '/cv',
  },
  integrations: [sitemap()],
});
