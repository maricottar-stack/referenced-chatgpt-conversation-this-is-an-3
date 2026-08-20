import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icons/icon.svg'],
            manifest: {
                name: 'Acolher para Integrar',
                short_name: 'Acolher',
                description: 'Guia de boas-vindas HUBRASIL',
                theme_color: '#075e64',
                background_color: '#f5f8f7',
                display: 'standalone',
                start_url: '/',
                icons: [
                    { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
                    { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' }
                ]
            }
        })
    ]
});
