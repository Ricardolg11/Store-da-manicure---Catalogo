import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
  base: '/Store-da-manicure---Catalogo/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'copy-unbundled-src-assets',
      apply: 'build',
      closeBundle(error?: Error): void {
        if (error) {
          return;
        }
        const distDir = path.resolve(__dirname, 'dist');
        const foldersToCopy = [
          {src: 'src/assets', dest: 'src/assets'},
          {src: 'imagens', dest: 'imagens'},
          {src: 'src/imagens', dest: 'imagens'},
        ];

        for (const folder of foldersToCopy) {
          const srcPath = path.resolve(__dirname, folder.src);
          const destPath = path.resolve(distDir, folder.dest);
          if (fs.existsSync(distDir) && fs.existsSync(srcPath)) {
            fs.cpSync(srcPath, destPath, {recursive: true, force: true});
          }
        }
      },
    },
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
