import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync, readdirSync } from 'node:fs';
import { render } from './src/pages.js';

const root = import.meta.dirname;
const pages = ['index', 'projetos', 'luiz', 'planos', 'contato'];

// Lê planos.json e confere tudo antes de publicar. Se houver erro, o build para e o site atual continua no ar.
function readPlans() {
  const stop = msg => { throw new Error(`\n\nplanos.json: ${msg}\nO site publicado não foi alterado. Corrija o arquivo e salve de novo.\n`); };
  let data;
  try { data = JSON.parse(readFileSync(resolve(root, 'planos.json'), 'utf8')); }
  catch (e) { stop(`o arquivo não é um JSON válido. Confira vírgulas e aspas. (${e.message})`); }
  const list = Array.isArray(data) ? data : data.planos;
  if (!Array.isArray(list)) stop('falta a lista "planos".');
  const plans = list.filter(p => p.ativo !== false).map((p, i) => {
    if (typeof p.nome !== 'string' || !p.nome.trim()) stop(`o plano número ${i + 1} está sem "nome".`);
    if (!Array.isArray(p.itens) || !p.itens.length) stop(`o plano "${p.nome}" precisa de uma lista "itens".`);
    return { ...p, resumo: p.resumo || '', preco: p.preco || '', destaque: false, _d: p.destaque === true };
  });
  if (!plans.length) stop('deixe pelo menos um plano com "ativo": true.');
  plans[Math.max(0, plans.findIndex(p => p._d))].destaque = true;
  return plans;
}

// A foto da página Luiz H. aparece sozinha quando existir public/images/luiz.jpg (ou .jpeg, .png, .webp).
const findPhoto = () => readdirSync(resolve(root, 'public/images')).find(f => /^luiz\.(jpe?g|png|webp)$/i.test(f)) || '';

export default defineConfig({
  base: './',
  server: { port: 3000 },
  plugins: [{
    name: 'paginas-prontas',
    buildStart() { this.addWatchFile(resolve(root, 'planos.json')); },
    configureServer(s) { s.watcher.add(resolve(root, 'planos.json')); s.watcher.on('change', f => f.endsWith('planos.json') && s.ws.send({ type: 'full-reload' })); },
    transformIndexHtml: { order: 'post', handler(html) { const page = html.match(/data-page="(\w+)"/)[1]; return html.replace('<!--app-->', () => render(page, { plans: readPlans(), photo: findPhoto() })); } }
  }],
  build: { rollupOptions: { input: Object.fromEntries(pages.map(p => [p, resolve(root, `${p}.html`)])) } }
});
