import { build } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('Starting build...');
await build({
  plugins: [react()],
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
    alias: [
      { find: '@', replacement: path.join(__dirname, 'src') },
      { find: '@components', replacement: path.join(__dirname, 'src/components') },
      { find: '@pages', replacement: path.join(__dirname, 'src/pages') },
      { find: '@context', replacement: path.join(__dirname, 'src/context') },
      { find: '@data', replacement: path.join(__dirname, 'src/data') },
      { find: '@lib', replacement: path.join(__dirname, 'src/lib') },
      { find: '@types', replacement: path.join(__dirname, 'src/types') },
    ]
  },
  build: { outDir: 'dist', sourcemap: false },
  logLevel: 'info',
});
console.log('BUILD COMPLETE');
