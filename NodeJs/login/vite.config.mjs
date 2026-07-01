import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            '^/(login|register)$': {
                target: 'http://localhost:4111',
                bypass(req) {
                    if (req.method === 'GET') {
                        return req.url;
                    }
                }
            }
        }
    },
    build: {
        outDir: 'dist'
    }
});
