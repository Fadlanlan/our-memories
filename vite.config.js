
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    base: '/our-memories/',

    plugins: [tailwindcss()],

    server: {
        host: '0.0.0.0',
        port: 5173,
        strictPort: true,
    },

    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: false,
    },
});
