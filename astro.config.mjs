import { defineConfig } from 'astro/config';

// TODO: set `site` to the real domain once it is known.
export default defineConfig({
  site: 'https://yambele.example',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
});
