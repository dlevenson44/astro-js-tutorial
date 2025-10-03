// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // defining output as server allows for catch-all dynamic routing
  output: 'server',

  integrations: [react()],

  adapter: node({
    mode: 'standalone'
  })
});