import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';
import icon from 'astro-icon';
import { satteri } from '@astrojs/markdown-satteri';
import { lessonBoxes } from './src/plugins/lesson-boxes.mjs';

export default defineConfig({
  site: 'https://jirrum-portfolio.vercel.app', // your real URL later
  integrations: [alpinejs({ entrypoint: '/src/alpine' }), icon()],
  markdown: {
    // Sätteri is Astro's Markdown engine. `directive` lets it read the lessons' ::: boxes,
    // and lessonBoxes turns each box into styled HTML.
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [lessonBoxes],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
