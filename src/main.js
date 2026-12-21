import './styles.css';
import { profile, content, projects, plans, contact } from './data/site.js';

const app = document.querySelector('#app');
const whatsappUrl = (message = 'Olá! Gostaria de conversar sobre a criação de um site.') =>
  profile.whatsapp ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(message)}` : profile.instagram;

const projectCards = projects.map((p) => `
  <article class="project-card reveal">
    <a class="project-image" href="${p.url || '#'}" target="_blank" rel="noreferrer" aria-label="Abrir projeto ${p.name}">
      <img src="${p.image}" alt="${p.alt}" loading="lazy" onerror="this.style.opacity=0">
      <span class="image-index">${p.number} / 03</span>
      <span class="image-arrow">↗</span>
    </a>
    <div class="project-meta"><span>${p.category}</span><span>${p.tag}</span></div>
    <h3>${p.name}</h3>
    <p>${p.description}</p>
    <a class="text-link" href="${p.url || '#'}" target="_blank" rel="noreferrer">Explorar projeto <span>↗</span></a>
  </article>`).join('');

const planCards = plans.map((p, i) => `
  <article class="plan-card reveal ${i === 1 ? 'featured' : ''}">
    <div class="plan-top"><span class="mono">${p.index} / 03</span><span class="plan-note">${p.note}</span></div>
    <h3>${p.name}</h3><p class="plan-description">${p.description}</p>
    <div class="plan-price">Vamos conversar<span>sobre seu projeto</span></div>
    <ul>${p.features.map(f => `<li><span>＋</span>${f}</li>`).join('')}</ul>
    <a class="button ${i === 1 ? 'button-dark' : 'button-outline'}" href="${whatsappUrl('Olá! Quero saber mais sobre o plano ' + p.name + '.')}" target="_blank" rel="noreferrer">Tenho interesse <span>↗</span></a>
  </article>`).join('');

app.innerHTML = `
  <header class="site-header">
    <a class="brand" href="index.html" aria-label="Luiz Henrique, início"><span class="brand-mark">LH.</span><span class="brand-name">Luiz Henrique<small>WEB DESIGN & DEVELOPMENT</small></span></a>
    <nav class="main-nav" aria-label="Navegação principal">
      <a href="index.html">Home</a><a href="projetos.html">Projetos</a><a href="luiz.html">Luiz H.</a><a href="planos.html">Planos</a><a href="contato.html">Contato</a>
    </nav>
    <div class="header-actions"><button class="theme-toggle" aria-label="Alternar tema" title="Alternar tema"><span class="theme-icon">☾</span></button><a class="header-cta" href="contato.html">Vamos conversar <span>↗</span></a><button class="menu-toggle" aria-label="Abrir menu">☰</button></div>
  </header>

  <main>
    <section class="hero section-pad" id="home">
      <div class="hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="status-dot"></span>${content.heroEyebrow}</div>
          <h1>${content.heroTitle.split(' à altura')[0]} <em>à altura</em> na internet.</h1>
          <p class="hero-lead">${content.heroText}</p>
          <div class="hero-actions"><a class="button button-dark" href="contato.html">Começar um projeto <span>↗</span></a><a class="text-link" href="projetos.html">Ver projetos <span>↓</span></a></div>
          <div class="hero-foot"><span class="mono">DESLIZE PARA EXPLORAR</span><span class="scroll-line"></span><span class="mono">23° 30' S · 47° 27' W</span></div>
        </div>
        <div class="hero-visual">
          <div class="hero-image-wrap"><img src="${content.heroImage}" alt="Ambiente de trabalho criativo" onerror="this.style.opacity=0"><div class="hero-image-overlay"></div><span class="vertical-note">DIGITAL EXPERIENCES — 2026</span><div class="floating-card"><span class="floating-label">FOCO DO PROJETO</span><strong>Design que aproxima.<br>Sites que funcionam.</strong><span class="floating-line"></span><small>DO CONCEITO AO ONLINE</small></div></div>
          <div class="visual-caption"><span>01 — 05</span><span>IDEIAS QUE GANHAM FORMA</span></div>
        </div>
      </div>
      <div class="hero-bottom"><span>DESENVOLVIMENTO WEB INDEPENDENTE</span><span>CRIADO COM INTENÇÃO <b>✳</b></span><span>${profile.location.toUpperCase()}</span></div>
    </section>

    <section class="intro-strip"><p>Não é só sobre estar online. <span>É sobre como sua marca é percebida.</span></p><span class="strip-symbol">✳</span></section>

    <section class="projects-section section-pad" id="projetos">
      <div class="section-heading reveal"><div><span class="eyebrow">01 — TRABALHOS SELECIONADOS</span><h2>Projetos que<br><em>ganham presença.</em></h2></div><p>Cada projeto começa entendendo a marca, o público e o que precisa acontecer quando alguém acessa o site.</p></div>
      <div class="projects-grid">${projectCards}</div>
      <div class="section-end"><span class="mono">UMA SELEÇÃO DE PROJETOS</span><a href="#contato" class="text-link">Seu projeto pode ser o próximo <span>↗</span></a></div>
    </section>

    <section class="about-section section-pad" id="luiz">
      <div class="about-left reveal"><span class="eyebrow">02 — QUEM ESTÁ POR TRÁS</span><div class="about-monogram">LH<span>.</span></div><div class="about-caption"><span>LUiz HENRIQUE</span><span>DESIGN · CÓDIGO · IDEIAS</span></div></div>
      <div class="about-content reveal"><span class="eyebrow">PRAZER, SOU O LUIZ.</span><h2>Entre lógica e estética, <em>existe um bom site.</em></h2><p>${content.aboutText}</p><p>${content.aboutExtra}</p><div class="about-facts"><div><strong>UNESP</strong><span>Engenharia de Controle<br>e Automação</span></div><div><strong>ID</strong><span>Agência de identidade<br>e comunicação</span></div><div><strong>SP</strong><span>Projetos para marcas<br>em qualquer lugar</span></div></div><a class="text-link" href="${profile.personalInstagram}" target="_blank" rel="noreferrer">Acompanhe minha jornada <span>↗</span></a></div>
    </section>

    <section class="process-band"><div class="eyebrow">DO PRIMEIRO PAPO AO LANÇAMENTO</div><div class="process-items"><div><span>01</span><strong>Entender</strong><small>Objetivo e contexto</small></div><b>→</b><div><span>02</span><strong>Planejar</strong><small>Estrutura e direção</small></div><b>→</b><div><span>03</span><strong>Criar</strong><small>Design e desenvolvimento</small></div><b>→</b><div><span>04</span><strong>Publicar</strong><small>Seu site no ar</small></div></div></section>

    <section class="plans-section section-pad" id="planos">
      <div class="section-heading reveal"><div><span class="eyebrow">03 — FORMAS DE TRABALHAR</span><h2>Um formato para<br><em>cada momento.</em></h2></div><p>O escopo e o investimento são definidos de acordo com as necessidades reais do projeto. Sem pacote engessado.</p></div>
      <div class="plans-grid">${planCards}</div>
      <p class="plans-footnote">Todos os projetos incluem alinhamento inicial e proposta personalizada. Valores definidos após entender o escopo.</p>
    </section>

    <section class="contact-section section-pad" id="contato">
      <div class="contact-top"><span class="eyebrow">04 — O PRÓXIMO PASSO COMEÇA AQUI</span><span class="contact-star">✳</span></div>
      <div class="contact-main"><h2>${contact.title.split('ideia')[0]}<em>ideia</em> do papel?</h2><p>${contact.text}</p><a class="button button-light" href="${whatsappUrl()}" target="_blank" rel="noreferrer">Iniciar conversa <span>↗</span></a></div>
      <div class="contact-bottom"><div><span class="mono">INSTAGRAM</span><a href="${profile.instagram}" target="_blank" rel="noreferrer">${contact.instagramLabel} ↗</a></div><div><span class="mono">LOCALIZAÇÃO</span><strong>${profile.location}</strong></div><div><span class="mono">STATUS</span><strong><i class="status-dot"></i> ${profile.availability}</strong></div></div>
    </section>
  </main>

  <footer class="site-footer"><a class="brand" href="index.html"><span class="brand-mark">LH.</span><span class="brand-name">Luiz Henrique<small>WEB DESIGN & DEVELOPMENT</small></span></a><span>© ${new Date().getFullYear()} · FEITO COM INTENÇÃO.</span><a href="index.html">VOLTAR AO INÍCIO ↑</a></footer>
  <div class="toast" role="status" aria-live="polite"></div>
`;


const page = document.body.dataset.page || 'home';
const pageSections = {
  home: ['home', 'intro-strip', 'process-band', 'contato'],
  projetos: ['projetos'],
  luiz: ['luiz', 'process-band'],
  planos: ['planos'],
  contato: ['contato']
};
document.querySelectorAll('main > section').forEach(section => {
  const key = section.id || (section.classList.contains('intro-strip') ? 'intro-strip' : section.classList.contains('process-band') ? 'process-band' : '');
  if (!pageSections[page]?.includes(key)) section.remove();
});
const navTargets = { home: 'index.html', projetos: 'projetos.html', luiz: 'luiz.html', planos: 'planos.html', contato: 'contato.html' };
document.querySelectorAll('.main-nav a').forEach(link => {
  const active = link.getAttribute('href') === navTargets[page];
  link.classList.toggle('active', active);
  if (active) link.setAttribute('aria-current', 'page');
});

const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('lh-theme');
if (savedTheme) root.dataset.theme = savedTheme;
const syncTheme = () => { themeButton.querySelector('.theme-icon').textContent = root.dataset.theme === 'dark' ? '☀' : '☾'; };
syncTheme();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('lh-theme', root.dataset.theme);
  syncTheme();
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => { nav.classList.toggle('open'); menuButton.textContent = nav.classList.contains('open') ? '×' : '☰'; });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...nav.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id)); }), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));
