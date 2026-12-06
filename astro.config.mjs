import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';

import icon from 'astro-icon';

export default defineConfig({
  site: 'https://jirrum-portfolio.vercel.app', // your real URL later
  integrations: [alpinejs({ entrypoint: '/src/alpine' }), icon()],
  vite: { plugins: [tailwindcss()] },
});