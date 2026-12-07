import { defineConfig } from 'astro/config';

// Production domain (used for canonical URLs).
export default defineConfig({
  site: 'https://yambele-network.de',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'always',
  // Start loading a page when its link is hovered/focused, so menu clicks feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
