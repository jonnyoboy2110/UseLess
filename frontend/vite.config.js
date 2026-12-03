import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MEDIA_DIR = path.resolve(__dirname, '../media');

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

/**
 * Serves the repository-level /media folder at http://localhost:5173/media/*
 * Missing files return a real 404 (instead of the SPA index.html) so that
 * <img> elements fire onError and our components can show a placeholder.
 */
function serveMedia() {
  let outDir;
  const handler = (req, res, next) => {
    if (!req.url || !req.url.startsWith('/media/')) return next();
    const rel = decodeURIComponent(req.url.slice('/media/'.length).split('?')[0]);
    const file = path.join(MEDIA_DIR, rel);
    if (!file.startsWith(MEDIA_DIR) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }
    res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-cache');
    fs.createReadStream(file).pipe(res);
  };
  return {
    name: 'useless-serve-media',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
    // Production: copy the repo-level /media folder into the build output so
    // images are served at /media/* on the deployed site too.
    configResolved(config) {
      if (config.command === 'build') outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (outDir && fs.existsSync(MEDIA_DIR)) {
        fs.cpSync(MEDIA_DIR, path.join(outDir, 'media'), { recursive: true });
      }
    },
  };
}

/**
 * Dev-only: runs the Vercel serverless function api/apply.js inside `npm run dev`
 * so the Careers form can be tested locally. Production uses Vercel's own runtime.
 */
function devApi(env) {
  return {
    name: 'useless-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/apply', async (req, res) => {
        let raw = '';
        for await (const chunk of req) raw += chunk;
        let body = {};
        try { body = raw ? JSON.parse(raw) : {}; } catch { /* handler rejects empty body */ }
        const mod = await server.ssrLoadModule('/api/apply.js');
        process.env.DISCORD_WEBHOOK_URL = env.DISCORD_WEBHOOK_URL;
        const out = { status: 200, headers: {} };
        const r = {
          setHeader: (k, v) => { out.headers[k] = v; return r; },
          status: (c) => { out.status = c; return r; },
          json: (o) => {
            res.statusCode = out.status;
            res.setHeader('Content-Type', 'application/json');
            for (const [k, v] of Object.entries(out.headers)) res.setHeader(k, v);
            res.end(JSON.stringify(o));
          },
        };
        await mod.default({ method: req.method, body }, r);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');
  return {
    plugins: [react(), serveMedia(), devApi(env)],
    server: { port: 5173, open: false },
  };
});
