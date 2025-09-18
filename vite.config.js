import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    build: {
        rollupOptions: {
            input: {
                main: 'index.html',
                closing: 'closing.html',
                services: 'services.html',
                title: 'title.html',
                deed: 'deed-document.html',
                fund: 'escrow-fund.html',
                header: 'header.html',
                footer: 'footer.html',

            }
        }
    }
})

