import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import preact from '@astrojs/preact';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  devToolbar: { enabled: false },
  redirects: {
    '/case-studies': {
      status: 301,
      destination: '/#case-studies',
    },
  },
  outDir: '_site',
  site: 'https://richardjphipps.co.uk',
  integrations: [preact(), mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'], // variable
      styles: ['normal'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Young Serif',
      cssVariable: '--font-young-serif',
      weights: ['400'],
      styles: ['normal'],
    },
  ],
});
