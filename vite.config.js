import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  server: { port: 3000 },
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        projetos: resolve(__dirname, 'projetos.html'),
        luiz: resolve(__dirname, 'luiz.html'),
        planos: resolve(__dirname, 'planos.html'),
        contato: resolve(__dirname, 'contato.html')
      }
    }
  }
});
