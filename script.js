/* =========================================================
   ANIME FESTIVAL BH 2026 – conteúdo e interações
   Para editar links/textos, altere apenas o objeto SECTIONS.
   ========================================================= */
const B = 'https://www.animefestival.com.br/2016/index.php';

const SECTIONS = [
  {
    id: 'informacoes', nav: 'Informações', kicker: '情報 · INFO', title: 'Informação geral sobre o evento',
    items: [
      ['📸', 'Fotos Meet & Greet BH 2023', `${B}/edicao-2020/fotos-meet-bh-2023`],
      ['🏆', 'Premiados Concursos 2025', `${B}/edicao-2020/premiados-concursos-2025`],
      ['📜', 'Normas do evento', `${B}/sobre-o-evento/normas-do-evento`],
      ['📍', 'Local do evento', `${B}/edicao-2020/endereco`],
      ['🔎', 'Achados e perdidos', `${B}/edicao-2020/achados-e-perdidos`],
      ['🚌', 'Caravanas', `${B}/edicao-2020/caravana`],
      ['🎟️', 'Sobre os ingressos', `${B}/edicao-2020/venda-de-ingressos`],
      ['⚖️', 'Lei da meia-entrada', `${B}/sobre-o-evento/lei-meia-entrada`],
      ['🏪', 'Cadastramento lojas', `${B}/edicao-2020/cadastramento-novas-lojas`],
      ['📱', 'Regras participação mídias sociais', 'http://www.animefestival.com.br/2016/index.php/sobre-o-evento/midias-sociais'],
      ['🗓️', 'Próximas edições', `${B}/sobre-o-evento/proximas-edicoes-2022`],
    ],
  },
  {
    id: 'horarios', nav: 'Horários', kicker: '時間 · HORÁRIOS', title: 'Horários',
    desc: 'Sábado, 24 de outubro de 2026, das 12h às 18h.',
    items: [
      ['⏰', 'Programação', `${B}/programacao`],
    ],
  },
  {
    id: 'atividades', nav: 'Atividades', kicker: '活動 · ATIVIDADES', title: 'Atividades',
    items: [
      ['🎮', 'GROG-MF', `${B}/atividades/grog`],
      ['🎤', 'Gincanas no palco', `${B}/atividades/gincanas`],
      ['👘', 'Espaço Moda Harajuku', null],
      ['⚔️', 'Arena Excalibur', `${B}/atividades/excalibur`],
      ['🎨', 'Artists Alley', `${B}/atividades/feira-publica-indep`],
      ['🕹️', 'Fliperamas Free Play', `${B}/atividades/fliperamas`],
      ['📷', 'Estúdio Cosplay', `${B}/atividades/estudio-cosplay`],
      ['👗', 'Vestiário Cosplay', `${B}/sobre-o-evento/vestiario-cosplay`],
      ['✏️', 'Oficina de desenho básico com Sandro Ribeiro', `${B}/atividades/workshop-desenho-basico`],
      ['🖌️', 'Oficina de desenho estilo mangá com Aida Bethônico', `${B}/atividades/oficina-desenho-de-manga`],
      ['🌸', 'Oficina de desenho kawaii com Valdo Alves (Casa dos Quadrinhos)', `${B}/atividades/oficina-tecnica-de-desenho-kawaii`],
    ],
  },
  {
    id: 'atracoes', nav: 'Atrações', kicker: '魅力 · ATRAÇÕES', title: 'Atrações',
    items: [
      ['❓', 'Super Quizz e Gincanas', null],
      ['📚', 'Palestra Mangá à Brasileira com Dan Aroeira (Casa dos Quadrinhos)', `${B}/atracoes/palestra-manga-a-brasileira-autoral-e-mercado-editorial`],
      ['🐱', 'Bate-papo influencer Neko Tenshi', `${B}/atracoes/bate-papo-neko-tenshi`],
      ['🎙️', 'Bate-papo dubladora Maíra Góes', `${B}/atracoes/bate-papo-dubladora-maira-goes`],
      ['💃', 'Desfile Moda Harajuku', `${B}/atracoes/desfile-e-bate-papo-moda-harajuku`],
      ['🎵', 'Concurso Dança K-pop', `${B}/atracoes/concurso-k-pop`],
      ['📝', 'Inscrição Concurso Dança K-pop', 'https://docs.google.com/forms/d/e/1FAIpQLScfZKTiMV7TEfbJmAWh7vozVu3vcJD472GHCEc6kb6LWkJM3g/viewform', 'Inscrição'],
      ['📋', 'Inscritos Concurso Dança K-pop', 'http://www.animefestival.com.br/2016/index.php/atracoes/concurso-k-pop'],
      ['🦸', 'Concurso Cosplay', `${B}/atracoes/concurso-cosplay`],
      ['📝', 'Inscrição Concurso Cosplay', 'https://docs.google.com/forms/d/e/1FAIpQLSdPXe6SfeasFrzn7FpQh-6Wr1wtcSZByAbs62IncpEeRgAXQQ/viewform', 'Inscrição'],
      ['📋', 'Inscritos Concurso Cosplay', 'http://www.animefestival.com.br/2016/index.php/atracoes/inscritos-concurso-cosplay'],
    ],
  },
  {
    id: 'servicos', nav: 'Serviços', kicker: 'サービス · SERVIÇOS', title: 'Serviços ao visitante',
    items: [
      ['📷', 'Estúdio Cosplay', `${B}/atividades/estudio-cosplay`],
      ['🏨', 'Parceria Hotéis Accor (Rede Ibis)', 'http://www.animefestival.com.br/2016/index.php/edicao-2020/parceria-hoteis-accor'],
      ['🎒', 'Guarda-volumes – R$ 5,00', `${B}/sobre-o-evento/guarda-volumes`],
      ['👗', 'Vestiário Cosplay', `${B}/sobre-o-evento/vestiario-cosplay`],
      ['🍜', 'Praça de alimentação', `${B}/edicao-2020/alimentacao`],
      ['🛍️', 'Lojas que participam do evento', `${B}/sobre-o-evento/lojas`],
    ],
  },
  {
    id: 'institucional', nav: 'Institucional', kicker: '会社 · INSTITUCIONAL', title: 'Institucional',
    items: [
      ['ℹ️', 'Sobre o evento', `${B}/sobre-o-evento`],
      ['📜', 'Normas do evento', `${B}/sobre-o-evento/normas-do-evento`],
      ['📱', 'Regras cadastramento mídias sociais', `${B}/sobre-o-evento/midias-sociais`],
      ['🤝', 'Ações sociais', `${B}/sobre-o-evento/acoes-sociais-anime-festival`],
      ['🖼️', 'Galeria de fotos', `${B}/sobre-o-evento/fotos`],
      ['🎁', 'Promoções redes sociais (sorteios de ingressos no site de vendas e redes sociais)', null],
      ['💬', 'Perguntas frequentes dos visitantes', `${B}/sobre-o-evento/perguntas-frequentes`],
      ['🗺️', 'Cidades de nossos visitantes', `${B}/edicao-2020/cidades-de-nossos-visitantes`],
      ['✉️', 'Contato', `${B}/contato`],
      ['💼', 'Trabalhe conosco', `${B}/sobre-o-evento/trabalhe-conosco`],
    ],
  },
];

/* Fotos do banner do topo: coloque as imagens na pasta img/ com estes nomes
   (ou mude a lista). Se nenhuma existir, o fundo animado azul continua. */
const HERO_IMAGES = [
  'img/cosplay-3.jpg',
  'img/cosplay-2.webp',
];

const EVENT_START = new Date('2026-10-24T12:00:00-03:00');
const EVENT_END   = new Date('2026-10-24T18:00:00-03:00');

/* ---------- Helpers ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ext = 'target="_blank" rel="noopener"';

/* ---------- Render menu ---------- */
function renderNav() {
  const list = $('#navList');
  list.innerHTML = SECTIONS.map((s) => `
    <li class="nav__item">
      <button class="nav__link" aria-expanded="false">${s.nav}<i class="chev"></i></button>
      <div class="dropdown">
        <a href="#${s.id}" class="dropdown__all"><strong>Ver tudo em ${s.nav} ↓</strong></a>
        ${s.items.map(([, t, url]) => url
          ? `<a href="${url}" ${ext}>${esc(t)}</a>`
          : `<span class="is-text">${esc(t)}</span>`).join('')}
      </div>
    </li>`).join('') + `
    <li class="nav__item"><a class="nav__link" href="${B}/contato" ${ext}>Contato</a></li>`;
}

/* ---------- Render sections ---------- */
function renderSections() {
  $('#sections').innerHTML = SECTIONS.map((s) => `
    <section class="section" id="${s.id}">
      <div class="container">
        <header class="section__head reveal">
          <span class="section__kicker">${s.kicker}</span>
          <h2 class="section__title">${s.title}</h2>
          ${s.desc ? `<p class="section__desc">${s.desc}</p>` : ''}
        </header>
        <div class="cards">
          ${s.items.map(([icon, t, url, tag]) => url ? `
            <a class="card reveal" href="${url}" ${ext}>
              <span class="card__icon">${icon}</span>
              <span class="card__body">
                <span class="card__title">${esc(t)}</span>
                ${tag ? `<span class="card__tag card__tag--form">${tag}</span>` : ''}
              </span>
              <span class="card__arrow">→</span>
            </a>` : `
            <div class="card card--static reveal">
              <span class="card__icon">${icon}</span>
              <span class="card__body">
                <span class="card__title">${esc(t)}</span>
                <span class="card__tag">No evento</span>
              </span>
            </div>`).join('')}
        </div>
      </div>
    </section>`).join('');
}

/* ---------- Menu (mobile + dropdowns) ---------- */
function initMenu() {
  const nav = $('#nav'), burger = $('#burger'), overlay = $('#overlay');
  const mobile = () => window.matchMedia('(max-width: 980px)').matches;

  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    burger.classList.toggle('active', open);
    overlay.classList.toggle('show', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    if (!open) closeDropdowns();
  };
  const closeDropdowns = (except) => $$('.nav__item.open').forEach((i) => {
    if (i !== except) { i.classList.remove('open'); $('.nav__link', i).setAttribute('aria-expanded', false); }
  });

  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  overlay.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); closeDropdowns(); } });

  $$('button.nav__link').forEach((btn) => btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = btn.parentElement;
    const open = !item.classList.contains('open');
    closeDropdowns(item);
    item.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  }));
  document.addEventListener('click', (e) => { if (!mobile() && !e.target.closest('.nav__item')) closeDropdowns(); });

  // Fecha o menu ao clicar em qualquer link
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => { if (!mobile()) setMenu(false); });
}

/* ---------- Countdown ---------- */
function initCountdown() {
  const el = { d: $('#cd-days'), h: $('#cd-hours'), m: $('#cd-min'), s: $('#cd-sec') };
  const box = $('#countdown'), done = $('#countdownDone');
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    const now = Date.now();
    let diff = EVENT_START - now;
    if (diff <= 0) {
      box.hidden = true; done.hidden = false;
      done.textContent = now < EVENT_END
        ? '🎉 O evento está acontecendo agora! Corre pro Minascentro!'
        : '✨ Obrigado a todos que participaram da 61ª edição! Fique de olho nas próximas edições.';
      clearInterval(timer); return;
    }
    const s = Math.floor(diff / 1000);
    el.d.textContent = pad(Math.floor(s / 86400));
    el.h.textContent = pad(Math.floor((s % 86400) / 3600));
    el.m.textContent = pad(Math.floor((s % 3600) / 60));
    el.s.textContent = pad(s % 60);
  };
  const timer = setInterval(tick, 1000); tick();
}

/* ---------- Banner de cosplays ---------- */
function initHeroBanner() {
  const hero = $('.hero'), box = $('#heroSlides');
  const loaded = [];
  let current = 0, timer, dots;

  const show = (i) => {
    const slides = $$('.hero__slide', box);
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('active', n === current));
    if (dots) $$('button', dots).forEach((d, n) => d.classList.toggle('active', n === current));
  };
  const start = () => { clearInterval(timer); if (loaded.length > 1) timer = setInterval(() => show(current + 1), 6000); };

  const finish = () => {
    if (!loaded.length) return;            // sem fotos: mantém o fundo animado
    box.innerHTML = loaded.map((src) => `<div class="hero__slide" style="background-image:url('${src}')"></div>`).join('');
    hero.classList.add('has-banner');
    if (loaded.length > 1) {
      dots = document.createElement('div');
      dots.className = 'hero__dots';
      dots.innerHTML = loaded.map((_, n) => `<button aria-label="Foto ${n + 1}"></button>`).join('');
      $$('button', dots).forEach((d, n) => d.addEventListener('click', () => { show(n); start(); }));
      hero.appendChild(dots);
    }
    requestAnimationFrame(() => show(0));
    start();
  };

  let pending = HERO_IMAGES.length;
  if (!pending) return;
  HERO_IMAGES.forEach((src, idx) => {
    const img = new Image();
    img.onload = () => { loaded[idx] = src; if (--pending === 0) { loaded.splice(0, loaded.length, ...loaded.filter(Boolean)); finish(); } };
    img.onerror = () => { if (--pending === 0) { loaded.splice(0, loaded.length, ...loaded.filter(Boolean)); finish(); } };
    img.src = src;
  });
}

/* ---------- Pétalas ---------- */
function initPetals() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = $('#sakura');
  const n = window.innerWidth < 600 ? 12 : 24;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span');
    const size = 6 + Math.random() * 10;
    Object.assign(p.style, {
      left: Math.random() * 100 + '%', width: size + 'px', height: size + 'px',
      animationDuration: 8 + Math.random() * 10 + 's', animationDelay: -Math.random() * 15 + 's',
      opacity: .3 + Math.random() * .5,
    });
    box.appendChild(p);
  }
}

/* ---------- Scroll: header, topo, reveal ---------- */
function initScroll() {
  const header = $('#header'), toTop = $('#toTop');
  const onScroll = () => {
    header.classList.toggle('scrolled', scrollY > 20);
    toTop.classList.toggle('show', scrollY > 600);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 6) * 60 + 'ms'; io.observe(el); });
}

/* ---------- Letreiro contínuo ---------- */
const track = $('.topbar__track');
track.innerHTML += track.innerHTML;

/* ---------- Init ---------- */
renderNav();
renderSections();
initMenu();
initCountdown();
initHeroBanner();
initPetals();
initScroll();
$('#year').textContent = new Date().getFullYear();
