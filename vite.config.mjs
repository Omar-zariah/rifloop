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

      // Copy script.js and standalone Web Component scripts
      ['script.js', 'rifloop-network.js', 'rifloop-clients.js', 'rifloop-tech.js', 'motion.css', 'motion.js'].forEach(file => {
        const src = path.resolve(file);
        const dest = path.resolve(out, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      });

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
