import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function copyScriptPlugin() {
  return {
    name: 'copy-script-plugin',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const scriptSrc = path.resolve(__dirname, 'script.js');
      if (fs.existsSync(distDir) && fs.existsSync(scriptSrc)) {
        fs.copyFileSync(scriptSrc, path.join(distDir, 'script.js'));
      }
    },
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [copyScriptPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    target: 'es2022',
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    hmr: process.env.DISABLE_HMR !== 'true',
    // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
});
