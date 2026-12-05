import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';

export default defineConfig({
  site: 'https://jirrum-portfolio.vercel.app', // your real URL later
  integrations: [alpinejs({ entrypoint: '/src/alpine' })],
  vite: { plugins: [tailwindcss()] },
});