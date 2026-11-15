import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {defineConfig} from 'vite';

const DEV_EXPORT_ZIP = '/tmp/sakib-hossain-portfolio.zip';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'dev-zip-export',
        configureServer(server) {
          server.middlewares.use('/sakib-hossain-portfolio.zip', (_req, res, next) => {
            if (!fs.existsSync(DEV_EXPORT_ZIP)) return next();
            const stat = fs.statSync(DEV_EXPORT_ZIP);
            res.setHeader('Content-Type', 'application/zip');
            res.setHeader('Content-Disposition', 'attachment; filename="sakib-hossain-portfolio.zip"');
            res.setHeader('Content-Length', String(stat.size));
            fs.createReadStream(DEV_EXPORT_ZIP).pipe(res);
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      sourcemap: false,
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
