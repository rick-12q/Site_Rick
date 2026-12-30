// Monta o HTML de cada página. Roda na hora do build (vite.config.js), então o conteúdo já chega pronto ao navegador e ao Google.
import { profile, messages, projects } from './data/site.js';

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Destaques no texto:  ==marca-texto==   ^^gigante^^  (podem ficar um dentro do outro)
const bare = s => String(s ?? '').replace(/==|\^\^/g, ''); // nome sem as marcas de destaque
const rich = s => esc(s)
  .replace(/\^\^(.+?)\^\^/g, '<strong class="fx fx-big">$1</strong>')
  .replace(/==(.+?)==/g, '<mark class="fx fx-mark">$1</mark>');
export const wa = msg => `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(msg)}`;
const ext = 'target="_blank" rel="noopener"';
const nav = [['home', 'index.html', 'Home'], ['projetos', 'projetos.html', 'Projetos'], ['luiz', 'luiz.html', 'Luiz H.'], ['planos', 'planos.html', 'Planos'], ['contato', 'contato.html', 'Contato']];
const icon = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.8 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  go: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" d="M4 12h15M13 5.5l6.5 6.5-6.5 6.5"/></svg>'
};

const header = page => `
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <header class="top">
    <a class="brand" href="index.html"${page === 'home' ? ' aria-current="page"' : ''}>Luiz Henrique</a>
    <nav class="nav" id="menu" aria-label="Principal">${nav.map(([k, h, t]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <button class="lamp" type="button" role="switch" aria-checked="true" aria-label="Luz da oficina"><i></i></button>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><span>Menu</span></button>
  </header>`;

const footer = `
  <footer class="foot">
    <a class="foot-call" href="${wa(messages.geral)}" ${ext}><span>Bora ligar essa máquina?</span>${icon.go}</a>
    <div class="foot-row">
      <nav aria-label="Rodapé">${nav.map(([, h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
      <p><a href="${wa(messages.geral)}" ${ext}>${profile.whatsappLabel}</a><a href="${profile.instagram}" ${ext}>${profile.instagramLabel}</a><span>${profile.location}</span></p>
    </div>
  </footer>`;

const field = '<canvas class="field" aria-hidden="true"></canvas>';
const red = (href, text, ic = 'wa', attrs = ext) => `<a class="btn btn-red" href="${href}" ${attrs}>${icon[ic]}<span>${text}</span></a>`;
const plain = (href, text) => `<a class="btn btn-ink" href="${href}"><span>${text}</span>${icon.go}</a>`;

const home = () => `${field}
  <main id="conteudo" class="story">
    <section class="step hero"><div class="hero-in">
      <h1 class="fit" aria-label="Sua marca à altura."><span class="fit-line only-wide">Sua marca</span><span class="fit-line only-narrow">Sua</span><span class="fit-line only-narrow">marca</span><span class="fit-line">à altura.</span></h1>
      <div class="hero-foot">
        <p>${rich('Desenvolvedor de Sites, que fazem ^^o seu negócio^^ se destacar.')}</p>
        <div class="acts">${red(wa(messages.geral), 'Chamar no WhatsApp')}${plain('projetos.html', 'Ver projetos')}</div>
      </div>
    </div></section>
    <section class="step"><div class="say"><h2>Primeiro, a estrutura.</h2><p>${rich('Definimos ^^juntos^^ como vai ser a forma do seu site e ==tudo que ele pode fazer==.')}</p></div></section>
    <section class="step"><div class="say"><h2>Depois, a sua cara.</h2><p>${rich('Cor, letra e movimento nascem do seu negócio para o seu negócio. ^^Nada de modelo pronto.^^')}</p></div></section>
    <section class="step"><div class="say"><h2>No bolso, inteiro.</h2><p>${rich('Seu cliente vai abrir ==no celular==. O site já nasce ^^pensando nele^^.')}</p></div></section>
    <section class="step"><div class="say"><h2>Já saíram da oficina.</h2>
      <ul class="picks">${projects.filter(p => !p.concept).map(p => `<li><a href="projetos.html#${p.id}" data-pick="${p.id}"><b>${esc(p.area)}</b></a></li>`).join('')}</ul></div></section>
    <section class="step"><div class="say"><h2>E o cliente chama.</h2><p>${rich('É para isso que o site existe. ^^Vamos construir o seu?^^')}</p><div class="acts">${red(wa(messages.geral), 'Chamar no WhatsApp')}${plain('planos.html', 'Ver planos')}</div></div></section>
  </main>
  <button class="down" type="button" aria-label="Próxima parte"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" d="M12 4v15M5.5 13l6.5 6.5 6.5-6.5"/></svg></button>${footer}`;

const pic = (p, k, eager) => `<picture><source media="(max-aspect-ratio: 4/5)" srcset="./images/projetos/${p.id}-${k}-m.webp"><img src="./images/projetos/${p.id}-${k}-d.webp" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false"></picture>`;

const projetos = () => `
  <main id="conteudo" class="reel" style="--n:${projects.length};--rf:${(0.5 / Math.tan(Math.PI / projects.length) + 0.07).toFixed(3)}">
    <h1 class="sr">Projetos</h1>
    <div class="reel-stage">
      <div class="drum-view" aria-hidden="true"><div class="drum">${projects.map((p, i) => `<div class="panel" data-i="${i}" style="--k:${i}"><img src="./images/projetos/${p.id}-1-d.webp" alt="" ${i > 1 ? 'loading="lazy"' : ''} decoding="async" draggable="false"></div>`).join('')}<i class="rim"></i></div></div>
      <ol class="reel-list">${projects.map((p, i) => `
        <li data-i="${i}"${i ? '' : ' class="on"'}>
          <h2${Math.max(...bare(p.name).split(' ').map(w => w.length)) > 11 ? ' class="long"' : ''}>${rich(p.name)}</h2>
          <p class="kind">${esc(p.kind)}${p.concept ? '' : ''}</p>
          <p>${rich(p.text)}</p>
          <a class="btn btn-red" href="#${p.id}" data-open="${p.id}"><span>${p.concept ? 'Entrar na ideia' : 'Entrar no projeto'}</span>${icon.go}</a>
        </li>`).join('')}</ol>
      <div class="ticks" aria-hidden="true">${projects.map(() => '<i></i>').join('')}</div>
    </div>
  </main>
  ${projects.map((p, i) => { const nx = projects[(i + 1) % projects.length]; return `
  <dialog class="dive" id="${p.id}" aria-label="${esc(bare(p.name))}">
    <div class="dive-scroll" tabindex="0"><div class="dive-track" style="--s:${p.scenes.length}"><div class="dive-stage">
      ${p.scenes.map((s, k) => `<div class="layer" data-d="${s.d}" data-m="${s.m}">${pic(p, k + 1)}</div>`).join('')}
      <div class="layer layer-end"><div class="end">
        <h2>${p.concept ? 'Quer uma dessas?' : esc(p.name)}</h2>
        <p>${p.concept ? 'Esta é uma ideia pronta para virar projeto. Dá para adaptar ao seu negócio.' : rich(p.text)}</p>
        <div class="acts">${p.url ? `<a class="btn btn-ink" href="${esc(p.url)}" ${ext}><span>Visitar o site</span>${icon.go}</a>` : ''}${red(wa(messages.projeto(bare(p.name))), 'Quero algo assim')}</div>
        <button class="next" type="button" data-next="${nx.id}"><span>Próximo</span><b>${esc(bare(nx.name))}</b></button>
      </div></div>
    </div></div></div>
    <div class="caps">${p.scenes.map(s => `<div class="cap"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join('')}</div>
    <p class="hint">Role para entrar</p>
    <button class="shut" type="button" aria-label="Fechar projeto"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="2.6" fill="none"/></svg></button>
  </dialog>`; }).join('')}
  ${footer}`;

const luiz = ({ photo }) => `${field}
  <main id="conteudo" class="solo${photo ? ' has-photo' : ''}"${photo ? ` data-photo="./images/${photo}"` : ''}>
    <h1 class="fit" aria-label="Luiz Henrique"><span class="fit-line">Luiz</span><span class="fit-line">Henrique</span></h1>
    <div class="solo-text">
      <p>${rich('Estudo Engenharia de Controle e Automação na UNESP Sorocaba, e aprendi em ==uma das melhores universidades do Brasil== a desenvolver sites pensados para você.')}</p>
      <p>${rich('Na era da Inteligência Artificial, ter um site diferente da maioria faz você ^^se destacar^^.')}</p>
      <p>Também atuo na <a href="${profile.agency}" ${ext}>ID</a>, agência identidade, desenvolvendo sites, sistemas e plataformas.</p>
      <div class="acts">${plain('projetos.html', 'Ver projetos')}<a class="btn btn-line" href="${profile.instagram}" ${ext}><span>${profile.instagramLabel}</span></a></div>
    </div>
  </main>${footer}`;

const planos = ({ plans }) => `${field}
  <main id="conteudo" class="plans">
    <section class="panel-board" aria-labelledby="t-planos">
      <h1 id="t-planos">Gire e escolha.</h1>
      <div class="dial" style="--n:${plans.length}">
        <div class="knob" aria-hidden="true"><i></i></div>
        <fieldset><legend class="sr">Plano</legend>${plans.map((p, i) => `<label style="--i:${i}"><input type="radio" name="plano" value="${i}"${p.destaque ? ' checked' : ''}><span>${esc(p.nome)}</span></label>`).join('')}</fieldset>
      </div>
      <div class="sheets" aria-live="polite">${plans.map((p, i) => `
        <article class="sheet" data-i="${i}">
          <h2>${esc(p.nome)}</h2>
          <p>${rich(p.resumo)}</p>
          <ul>${p.itens.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <p class="price">${esc(p.preco || 'Sob consulta')}</p>
          ${red(wa(messages.plano(p.nome)), `Quero o ${esc(p.nome)}`)}
        </article>`).join('')}</div>
    </section>
    <section class="compare" aria-labelledby="t-comp">
      <h2 id="t-comp">Todos lado a lado</h2>
      <ul>${plans.map(p => `<li><h3>${esc(p.nome)}</h3><p>${p.itens.map(esc).join(', ').toLowerCase().replace(/seo/g, 'SEO').replace(/whatsapp/g, 'WhatsApp').replace(/^./, c => c.toUpperCase())}.</p><div><b>${esc(p.preco || 'Sob consulta')}</b><a href="${wa(messages.plano(p.nome))}" ${ext}>Falar sobre este<span class="sr"> plano, ${esc(p.nome)}, no WhatsApp</span></a></div></li>`).join('')}</ul>
      <p class="note">${rich('O valor sai depois de ==uma conversa== sobre o que o seu site precisa fazer.')}</p>
    </section>
  </main>${footer}`;

const contato = ({ plans }) => `${field}
  <main id="conteudo" class="contact">
    <div class="press">
      <h1>Aperte para conversar.</h1>
      <a class="big" href="${wa(messages.geral)}" ${ext} aria-label="Conversar com o Luiz no WhatsApp"><span class="big-ring"></span><span class="big-cap">${icon.wa}</span></a>
    </div>
    <div class="desk">
      <form class="form" data-wa="${profile.whatsapp}">
        <h2>Ou já mande pronto</h2>
        <label>Seu nome<input name="nome" autocomplete="name" required></label>
        <label>O que você precisa<select name="assunto"><option>Um site novo</option><option>Refazer meu site</option>${plans.map(p => `<option>Plano ${esc(p.nome)}</option>`).join('')}<option>Outra coisa</option></select></label>
        <label>Conte um pouco<textarea name="msg" rows="3" placeholder="Meu negócio é…"></textarea></label>
        <button class="btn btn-red" type="submit">${icon.wa}<span>Abrir no WhatsApp</span></button>
      </form>
      <dl class="ways">
        <div><dt>WhatsApp</dt><dd><a href="${wa(messages.geral)}" ${ext}>${profile.whatsappLabel}</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="${profile.instagram}" ${ext}>${profile.instagramLabel}</a></dd></div>
        <div><dt>Agência ID</dt><dd><a href="${profile.agency}" ${ext}>${profile.agencyLabel}</a></dd></div>
        <div><dt>Onde fico</dt><dd>${profile.location}</dd></div>
      </dl>
    </div>
  </main>${footer}`;

const views = { home, projetos, luiz, planos, contato };
export const render = (page, data) => header(page) + views[page](data);
