import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function copyStaticExtras() {
  return {
    name: 'copy-static-extras',
    closeBundle() {
      const out = path.resolve('dist');
      if (!fs.existsSync(out)) fs.mkdirSync(out, { recursive: true });

      // Copy vendor directory
      const vendorSrc = path.resolve('vendor');
      const vendorDest = path.resolve(out, 'vendor');
      if (fs.existsSync(vendorSrc)) {
        fs.cpSync(vendorSrc, vendorDest, { recursive: true });
      }

      // Copy media directory
      const mediaSrc = path.resolve('media');
      const mediaDest = path.resolve(out, 'media');
      if (fs.existsSync(mediaSrc)) {
        fs.cpSync(mediaSrc, mediaDest, { recursive: true });
      }

      // Copy script.js
      const scriptSrc = path.resolve('script.js');
      const scriptDest = path.resolve(out, 'script.js');
      if (fs.existsSync(scriptSrc)) {
        fs.copyFileSync(scriptSrc, scriptDest);
      }

      // Copy .htaccess if present
      const htaccessSrc = path.resolve('.htaccess');
      const htaccessDest = path.resolve(out, '.htaccess');
      if (fs.existsSync(htaccessSrc)) {
        fs.copyFileSync(htaccessSrc, htaccessDest);
      }
    }
  };
}

export default defineConfig({
  root: '.',
  server: {
    port: 3000,
    open: false
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  },
  plugins: [copyStaticExtras()]
});
