import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gurita.anuneanu.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
