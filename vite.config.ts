import { defineConfig, loadEnv, type Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// Plain ESM Netlify Function — shared by production (Netlify) and the local dev/preview server.
import { handleChatRequest } from './netlify/functions/chat.mjs';

function readRequestBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > 2_000_000) {
        reject(new Error('payload_too_large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/** Serves /api/chat locally by invoking the same handler Netlify deploys. */
function createChatMiddleware() {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const url = req.url || '';
    if (!url.startsWith('/api/chat')) {
      next();
      return;
    }

    void (async () => {
      try {
        const method = (req.method || 'GET').toUpperCase();
        const request =
          method === 'GET' || method === 'HEAD'
            ? new Request(`http://localhost${url}`, { method })
            : new Request(`http://localhost${url}`, {
                method,
                headers: { 'content-type': req.headers['content-type'] || 'application/json' },
                body: new Uint8Array(await readRequestBody(req)),
              });

        const response: Response = await handleChatRequest(request);

        res.statusCode = response.status;
        response.headers.forEach((value, key) => {
          if (key.toLowerCase() === 'connection') return;
          res.setHeader(key, value);
        });
        res.flushHeaders?.();

        if (!response.body) {
          res.end();
          return;
        }

        const reader = response.body.getReader();
        let clientClosed = false;
        res.on('close', () => {
          clientClosed = true;
          void reader.cancel().catch(() => {});
        });

        while (!clientClosed) {
          const { value, done } = await reader.read();
          if (done) break;
          res.write(Buffer.from(value));
        }
        if (!res.writableEnded) res.end();
      } catch (error) {
        if (!res.headersSent) res.statusCode = 500;
        if (!res.writableEnded) res.end(JSON.stringify({ error: 'local_api_failed' }));
        console.warn('[amexo] local /api/chat middleware error:', error);
      }
    })();
  };
}

function amexoApiPlugin(): Plugin {
  return {
    name: 'amexo-api',
    configureServer(server) {
      server.middlewares.use(createChatMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createChatMiddleware());
    },
  };
}

export default defineConfig(({ mode }) => {
  // Make .env values (e.g. OPENAI_API_KEY) visible to the shared chat handler in dev/preview.
  // Only non-VITE_ variables are copied, so nothing here is ever exposed to the browser bundle.
  const fileEnv = loadEnv(mode, process.cwd(), '');
  for (const [key, value] of Object.entries(fileEnv)) {
    if (!key.startsWith('VITE_') && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }

  return {
    plugins: [react(), tailwindcss(), amexoApiPlugin()],
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'motion-vendor': ['framer-motion', 'gsap'],
            'icon-vendor': ['lucide-react'],
          },
        },
      },
    },
  };
});
