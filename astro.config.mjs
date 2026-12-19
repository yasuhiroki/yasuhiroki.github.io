import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://yasuhiroki.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
