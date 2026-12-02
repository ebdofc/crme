import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    {
      name: 'crme-initial-loading',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          if (!html.includes('/src/js/pages/layout.js')) return html;
          return html.replace(/<head(?:\s[^>]*)?>/i, (head) => head + `
    <style id="crme-initial-loading">
      body { visibility: hidden; }
      body:not([style*="visibility"])::before {
        content: "Carregando CRME...";
        visibility: visible;
        position: fixed;
        inset: 0;
        z-index: 2147483646;
        display: grid;
        place-items: center;
        background: #f7f8f5;
        color: #465536;
        font: 600 15px Arial, sans-serif;
      }
    </style>`);
        },
      },
    },
    {
      name: 'crme-favicon',
      transformIndexHtml() {
        return [{ tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' }, injectTo: 'head' }];
      },
    },
    {
      name: 'emit-orgaos-catalog',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'orgaos.json',
          source: readFileSync(resolve(import.meta.dirname, 'orgaos.json')),
        });
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        manutencao: resolve(import.meta.dirname, 'manutencao.html'),
        index: resolve(import.meta.dirname, 'index.html'),
        dashboard: resolve(import.meta.dirname, 'dashboard.html'),
        noticias: resolve(import.meta.dirname, 'noticias.html'),
        documentos: resolve(import.meta.dirname, 'documentos.html'),
        consultar: resolve(import.meta.dirname, 'consultar.html'),
        'controle-patentes': resolve(import.meta.dirname, 'controle-patentes.html'),
        alistamento: resolve(import.meta.dirname, 'alistamento.html'),
        acoes: resolve(import.meta.dirname, 'acoes.html'),
        aulas: resolve(import.meta.dirname, 'aulas.html'),
        orgaos: resolve(import.meta.dirname, 'orgaos.html'),
        ciclos: resolve(import.meta.dirname, 'ciclos.html'),
        monitoramento: resolve(import.meta.dirname, 'monitoramento.html'),
        administracao: resolve(import.meta.dirname, 'administracao.html'),
        permanencia: resolve(import.meta.dirname, 'permanencia.html'),
      },
    },
  },
});
