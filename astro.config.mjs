// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://hiina.space',
  // plain browser-default code blocks
  markdown: { syntaxHighlight: false },
  integrations: [mdx()],
});
