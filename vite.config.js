import { defineConfig } from 'vite';
import { resolve } from 'path';
import { renderSeoHead, renderHeader, renderFooter } from './src/partials/layout.js';

function sonthuyLayoutPlugin() {
  return {
    name: 'sonthuy-html-partials',
    transformIndexHtml(html, ctx) {
      const normalized = (ctx.filename || ctx.path || '').replace(/\\/g, '/');
      const isEn = /\/en\/(index\.html|products\.html|process\.html|customers\.html|contact\.html)?$/.test(normalized);
      const lang = isEn ? 'en' : 'vi';

      let pageKey = 'home';
      if (normalized.endsWith('/products.html')) pageKey = 'products';
      else if (normalized.endsWith('/process.html')) pageKey = 'process';
      else if (normalized.endsWith('/customers.html')) pageKey = 'customers';
      else if (normalized.endsWith('/contact.html')) pageKey = 'contact';

      const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
      const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
      const meta = {
        title: titleMatch ? titleMatch[1] : undefined,
        description: descMatch ? descMatch[1] : undefined,
      };

      return html
        .replace('<!-- @head-seo -->', renderSeoHead(lang, pageKey, meta))
        .replace('<!-- @header -->', renderHeader(lang, pageKey))
        .replace('<!-- @footer -->', renderFooter(lang));
    },
  };
}

export default defineConfig({
  plugins: [sonthuyLayoutPlugin()],
  build: {
    minify: 'esbuild',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        products: resolve(__dirname, 'products.html'),
        process: resolve(__dirname, 'process.html'),
        customers: resolve(__dirname, 'customers.html'),
        contact: resolve(__dirname, 'contact.html'),
        enMain: resolve(__dirname, 'en/index.html'),
        enProducts: resolve(__dirname, 'en/products.html'),
        enProcess: resolve(__dirname, 'en/process.html'),
        enCustomers: resolve(__dirname, 'en/customers.html'),
        enContact: resolve(__dirname, 'en/contact.html'),
      },
    },
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
  },
  server: {
    port: 3000,
    open: false,
  },
  preview: {
    port: 4173,
  },
});
