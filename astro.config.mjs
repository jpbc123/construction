import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  redirects: {
    '/': '/demo',
    // Previews switched off after 21 days (leads/preview-expiry-register.csv in jpbc-webdesign). Data kept in data/ended/.
    '/miss-renovate': '/preview-ended',
    '/miss-renovate/about': '/preview-ended',
    '/miss-renovate/portfolio': '/preview-ended',
    '/miss-renovate/quote': '/preview-ended',
    '/miss-renovate/services': '/preview-ended',
  },
});
