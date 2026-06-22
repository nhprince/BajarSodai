const { build } = require('vite');
const react = require('@vitejs/plugin-react');
const tailwind = require('@tailwindcss/vite');

async function run() {
  console.log('Starting build...');
  await build({
    plugins: [react(), tailwind()],
    build: { outDir: 'dist', sourcemap: false },
    logLevel: 'info',
  });
  console.log('BUILD COMPLETE');
}
run().catch(e => { console.error(e); process.exit(1); });
