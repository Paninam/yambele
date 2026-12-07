import { defineConfig } from 'astro/config';

// TODO: set `site` to the real domain once it is known.
export default defineConfig({
  site: 'https://yambele.example',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
  // Start loading a page when its link is hovered/focused, so menu clicks feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
