import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import alpinejs from '@astrojs/alpinejs';
import icon from 'astro-icon';
import { satteri } from '@astrojs/markdown-satteri';
import { lessonCode, lessonBoxes } from './src/plugins/lesson-markdown.mjs';

export default defineConfig({
  site: 'https://jirrum-portfolio.vercel.app', // your real URL later
  integrations: [alpinejs({ entrypoint: '/src/alpine' }), icon()],
  markdown: {
    // No Shiki: it would replace our styled code boxes with its own <pre>. The lessons' code
    // boxes are plain light text on dark, like the reference.
    syntaxHighlight: false,
    // Sätteri is Astro's Markdown engine. `directive` lets it read the lessons' ::: boxes.
    // Our two plugins style the code blocks, then the boxes (the order matters).
    processor: satteri({
      features: { directive: true },
      mdastPlugins: [lessonCode, lessonBoxes],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
