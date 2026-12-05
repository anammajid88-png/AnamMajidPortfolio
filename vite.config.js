import { defineConfig } from 'vite';
import { readdirSync, copyFileSync, mkdirSync } from 'node:fs';

// Flat edition: all files live next to index.html. This plugin copies the media
// (videos, images, posters, favicon, CV pdf) into the build output root.
const MEDIA = /\.(mp4|jpe?g|png|webp|pdf|svg)$/i;
export default defineConfig({
  publicDir: false,
  plugins: [{
    name: 'copy-root-media',
    apply: 'build',
    closeBundle() {
      mkdirSync('dist', { recursive: true });
      for (const f of readdirSync('.')) if (MEDIA.test(f)) copyFileSync(f, 'dist/' + f);
    }
  }]
});
