'use strict';

/* =============================================
   BEE GARDEN CODE — script.js
   180 níveis: HTML + CSS + JS (20 init + 20 mid + 20 adv cada)
   ============================================= */

const appState = {
  screen: 'welcome',
  currentTrail: null,
  currentLevelIndex: 0,
  progress: { html: [], css: [], js: [] },
};

/* === SVG DA ABELHA (amarelo vibrante #FFD700) === */
const BEE_SVG = `<svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="26" cy="30" rx="13" ry="10" fill="#FFD700"/>
  <ellipse cx="26" cy="30" rx="13" ry="10" fill="none" stroke="#333" stroke-width="1"/>
  <rect x="17" y="27" width="18" height="3" rx="1.5" fill="#222" opacity="0.5"/>
  <rect x="17" y="32" width="18" height="3" rx="1.5" fill="#222" opacity="0.5"/>
  <circle cx="26" cy="20" r="7" fill="#FFD700" stroke="#333" stroke-width="1"/>
  <ellipse cx="16" cy="22" rx="7" ry="4" fill="#AEE0FF" opacity="0.85" transform="rotate(-20 16 22)"/>
  <ellipse cx="36" cy="22" rx="7" ry="4" fill="#AEE0FF" opacity="0.85" transform="rotate(20 36 22)"/>
  <circle cx="23" cy="19" r="1.5" fill="#333"/>
  <circle cx="29" cy="19" r="1.5" fill="#333"/>
  <line x1="22" y1="13" x2="20" y2="10" stroke="#333" stroke-width="1.2"/>
  <line x1="30" y1="13" x2="32" y2="10" stroke="#333" stroke-width="1.2"/>
  <circle cx="20" cy="9.5" r="1.5" fill="#FFD700" stroke="#333" stroke-width="0.8"/>
  <circle cx="32" cy="9.5" r="1.5" fill="#FFD700" stroke="#333" stroke-width="0.8"/>
</svg>`;

const BEE_ANIM = `<svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg" style="animation:beeBob 1.2s ease-in-out infinite;">
  <ellipse cx="26" cy="30" rx="13" ry="10" fill="#FFD700"/>
  <ellipse cx="26" cy="30" rx="13" ry="10" fill="none" stroke="#333" stroke-width="1"/>
  <rect x="17" y="27" width="18" height="3" rx="1.5" fill="#222" opacity="0.5"/>
  <rect x="17" y="32" width="18" height="3" rx="1.5" fill="#222" opacity="0.5"/>
  <circle cx="26" cy="20" r="7" fill="#FFD700" stroke="#333" stroke-width="1"/>
  <ellipse cx="16" cy="22" rx="7" ry="4" fill="#AEE0FF" opacity="0.85" transform="rotate(-20 16 22)"/>
  <ellipse cx="36" cy="22" rx="7" ry="4" fill="#AEE0FF" opacity="0.85" transform="rotate(20 36 22)"/>
  <circle cx="23" cy="19" r="1.5" fill="#333"/>
  <circle cx="29" cy="19" r="1.5" fill="#333"/>
  <line x1="22" y1="13" x2="20" y2="10" stroke="#333" stroke-width="1.2"/>
  <line x1="30" y1="13" x2="32" y2="10" stroke="#333" stroke-width="1.2"/>
  <circle cx="20" cy="9.5" r="1.5" fill="#FFD700" stroke="#333" stroke-width="0.8"/>
  <circle cx="32" cy="9.5" r="1.5" fill="#FFD700" stroke="#333" stroke-width="0.8"/>
</svg>`;


/* =========================================
   ABELHA SVG — ORIGINAL (sem feições)
   Parâmetros: stripeColor, bodyColor, opacity, scale, rotate
   ========================================= */
function beeSVG({ stripe = '#1a1a1a', body = '#FFD700', head = '#FFD700', wing = '#AEE0FF', wingOp = '0.85', scale = 1, rotate = 0, animate = false } = {}) {
  const anim = animate
    ? `<animateTransform attributeName="transform" type="translate" additive="sum" values="0,0;0,-5;0,0" dur="1s" repeatCount="indefinite"/>`
    : '';
  const rot = rotate ? ` transform="rotate(${rotate})"` : '';
  return `<svg width="${52*scale}" height="${52*scale}" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg"${rot}>
  ${anim}
  <ellipse cx="26" cy="30" rx="13" ry="10" fill="${body}"/>
  <ellipse cx="26" cy="30" rx="13" ry="10" fill="none" stroke="#333" stroke-width="1"/>
  <rect x="17" y="27" width="18" height="3" rx="1.5" fill="${stripe}" opacity="0.85"/>
  <rect x="17" y="32" width="18" height="3" rx="1.5" fill="${stripe}" opacity="0.85"/>
  <circle cx="26" cy="20" r="7" fill="${head}" stroke="#333" stroke-width="1"/>
  <ellipse cx="16" cy="22" rx="7" ry="4" fill="${wing}" opacity="${wingOp}" transform="rotate(-20 16 22)"/>
  <ellipse cx="36" cy="22" rx="7" ry="4" fill="${wing}" opacity="${wingOp}" transform="rotate(20 36 22)"/>
  <circle cx="23" cy="19" r="1.5" fill="#333"/>
  <circle cx="29" cy="19" r="1.5" fill="#333"/>
  <line x1="22" y1="13" x2="20" y2="10" stroke="#333" stroke-width="1.2"/>
  <line x1="30" y1="13" x2="32" y2="10" stroke="#333" stroke-width="1.2"/>
  <circle cx="20" cy="9.5" r="1.5" fill="${head}" stroke="#333" stroke-width="0.8"/>
  <circle cx="32" cy="9.5" r="1.5" fill="${head}" stroke="#333" stroke-width="0.8"/>
</svg>`;
}

/* =========================================
   JARDIM BASE — fundo sempre presente
   ========================================= */
function gardenBg(ok) {
  const gc = ok ? '#2A1855' : '#15102e';
  const gc2 = ok ? '#0D0820' : '#080510';
  const grs = ok ? '#2E7D2E' : '#163016';
  const grb = ok ? '#1E5C1E' : '#0F2E0F';
  const hill1 = ok ? '#2A5C2A' : '#1A3A1A';
  const hill2 = ok ? '#1E4A1E' : '#122612';
  const grassBlades = [6,22,38,54,70,88,104,120,136,155,172,188,206,222,240,258,274,290,306].map(x =>
    `<line x1="${x}" y1="148" x2="${x-2}" y2="${133+((x*7)%9)}" stroke="${ok?'#3a9e3a':'#1c4e1c'}" stroke-width="1.5" opacity="0.7"/>`
  ).join('');
  const stars = ok
    ? `<circle cx="20" cy="14" r="1" fill="#fff" opacity="0.7"><animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.1s" repeatCount="indefinite"/></circle>
       <circle cx="70" cy="8" r="0.8" fill="#fff" opacity="0.5"><animate attributeName="opacity" values="0.5;0.1;0.5" dur="1.7s" repeatCount="indefinite"/></circle>
       <circle cx="130" cy="12" r="1" fill="#fff" opacity="0.8"><animate attributeName="opacity" values="0.8;0.2;0.8" dur="2.4s" repeatCount="indefinite"/></circle>
       <circle cx="200" cy="6" r="0.8" fill="#fff" opacity="0.6"><animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.9s" repeatCount="indefinite"/></circle>
       <circle cx="260" cy="14" r="1" fill="#FFD700" opacity="0.5"><animate attributeName="opacity" values="0.5;0.1;0.5" dur="3.1s" repeatCount="indefinite"/></circle>
       <circle cx="305" cy="9" r="0.8" fill="#fff" opacity="0.7"><animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.6s" repeatCount="indefinite"/></circle>`
    : `<circle cx="40" cy="18" r="0.7" fill="#fff" opacity="0.25"/>
       <circle cx="130" cy="10" r="0.6" fill="#fff" opacity="0.2"/>
       <circle cx="220" cy="16" r="0.7" fill="#fff" opacity="0.2"/>
       <circle cx="290" cy="8" r="0.6" fill="#fff" opacity="0.2"/>`;
  const moon = ok
    ? `<circle cx="272" cy="24" r="16" fill="#FFD700" opacity="0.15"/><circle cx="272" cy="24" r="10" fill="#FFD700" opacity="0.22"/><circle cx="272" cy="24" r="6" fill="#FFD700" opacity="0.65"/>`
    : `<circle cx="272" cy="26" r="9" fill="#ccc" opacity="0.1"/><circle cx="272" cy="26" r="5" fill="#ddd" opacity="0.14"/>`;
  return `
    <rect width="320" height="200" fill="url(#gSky)"/>
    ${stars}
    ${moon}
    <ellipse cx="80" cy="142" rx="100" ry="55" fill="${hill1}" opacity="0.7"/>
    <ellipse cx="240" cy="147" rx="110" ry="50" fill="${hill2}" opacity="0.7"/>
    <rect x="0" y="148" width="320" height="52" fill="${grb}"/>
    <rect x="0" y="148" width="320" height="8" fill="${grs}"/>
    ${grassBlades}`;
}

/* Flor SVG posicionável */
function flower(x, y, petals = '#ff6b9d', center = '#FFD700', stemH = 22, size = 1) {
  const r = 8 * size, pr = 5 * size, cr = 4 * size;
  const stem = `<line x1="${x}" y1="${y}" x2="${x}" y2="${y+stemH}" stroke="#3a9e3a" stroke-width="${2*size}"/>`;
  const pts = [0,60,120,180,240,300].map(a => {
    const px = x + Math.round(Math.cos(a*Math.PI/180)*r);
    const py = y + Math.round(Math.sin(a*Math.PI/180)*r);
    return `<ellipse cx="${px}" cy="${py}" rx="${pr}" ry="${Math.round(pr*0.6)}" fill="${petals}" opacity="0.92" transform="rotate(${a} ${px} ${py})"/>`;
  }).join('');
  return stem + pts + `<circle cx="${x}" cy="${y}" r="${cr}" fill="${center}"/><circle cx="${x}" cy="${y}" r="${cr*0.5}" fill="#ff9c00"/>`;
}

/* Abelha inline para posicionar dentro do SVG do jardim */
function beeInSVG(x, y, opts = {}) {
  const sc = opts.scale || 0.72;
  const w = 52 * sc, h = 52 * sc;
  const stripe = opts.stripe || '#1a1a1a';
  const body   = opts.body   || '#FFD700';
  const head   = opts.head   || '#FFD700';
  const wing   = opts.wing   || '#AEE0FF';
  const rot    = opts.rotate || 0;
  const animTag = opts.animate !== false
    ? `<animateTransform attributeName="transform" type="translate" additive="sum" values="0,0;0,-4;0,0" dur="1s" repeatCount="indefinite"/>`
    : '';
  return `<g transform="translate(${x - w/2}, ${y - h/2}) rotate(${rot} ${w/2} ${h/2})">
  ${animTag}
  <ellipse cx="${26*sc}" cy="${30*sc}" rx="${13*sc}" ry="${10*sc}" fill="${body}"/>
  <ellipse cx="${26*sc}" cy="${30*sc}" rx="${13*sc}" ry="${10*sc}" fill="none" stroke="#333" stroke-width="${sc}"/>
  <rect x="${17*sc}" y="${27*sc}" width="${18*sc}" height="${3*sc}" rx="${1.5*sc}" fill="${stripe}" opacity="0.85"/>
  <rect x="${17*sc}" y="${32*sc}" width="${18*sc}" height="${3*sc}" rx="${1.5*sc}" fill="${stripe}" opacity="0.85"/>
  <circle cx="${26*sc}" cy="${20*sc}" r="${7*sc}" fill="${head}" stroke="#333" stroke-width="${sc}"/>
  <ellipse cx="${16*sc}" cy="${22*sc}" rx="${7*sc}" ry="${4*sc}" fill="${wing}" opacity="0.85" transform="rotate(-20 ${16*sc} ${22*sc})"/>
  <ellipse cx="${36*sc}" cy="${22*sc}" rx="${7*sc}" ry="${4*sc}" fill="${wing}" opacity="0.85" transform="rotate(20 ${36*sc} ${22*sc})"/>
  <circle cx="${23*sc}" cy="${19*sc}" r="${1.5*sc}" fill="#333"/>
  <circle cx="${29*sc}" cy="${19*sc}" r="${1.5*sc}" fill="#333"/>
  <line x1="${22*sc}" y1="${13*sc}" x2="${20*sc}" y2="${10*sc}" stroke="#333" stroke-width="${1.2*sc}"/>
  <line x1="${30*sc}" y1="${13*sc}" x2="${32*sc}" y2="${10*sc}" stroke="#333" stroke-width="${1.2*sc}"/>
  <circle cx="${20*sc}" cy="${9.5*sc}" r="${1.5*sc}" fill="${head}" stroke="#333" stroke-width="${0.8*sc}"/>
  <circle cx="${32*sc}" cy="${9.5*sc}" r="${1.5*sc}" fill="${head}" stroke="#333" stroke-width="${0.8*sc}"/>
  ${opts.glow ? `<circle cx="${26*sc}" cy="${20*sc}" r="${12*sc}" fill="#FFD700" opacity="0.18"><animate attributeName="r" values="${12*sc};${18*sc};${12*sc}" dur="1.5s" repeatCount="indefinite"/></circle>` : ''}
</g>`;
}

/* Monta jardim completo com SVG customizado dentro */
function garden(el, ok, innerSVG, badge = '', badgeColor = '#FFD700') {
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  el.innerHTML = `
  <svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs>
      <radialGradient id="gSky" cx="50%" cy="0%" r="100%">
        <stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/>
        <stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/>
      </radialGradient>
      <radialGradient id="gGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="#FFD700" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${gardenBg(ok)}
    ${innerSVG}
  </svg>
  ${badge ? `<div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;">
    <span style="background:${ok?badgeColor:'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?badgeColor:'#333'};box-shadow:${ok?`0 0 10px ${badgeColor}55`:'none'};">${ok ? badge : '✎ aguardando código...'}</span>
  </div>` : ''}`;
}

/* Cena padrão — abelha em voo centralizada sobre flores */
function sceneDefault(el, ok, badge, color = '#FFD700') {
  const beeY  = ok ? 95 : 80;
  const beeX  = 160;
  const flowers =
    flower(56,  115, ok?'#ff6b9d':'#552233', ok?'#FFD700':'#3a2a00', 20, 0.9) +
    flower(264, 110, ok?'#a855f7':'#3a1a55', ok?'#FFD700':'#3a2a00', 25, 1.0) +
    flower(160, 120, ok?'#34d399':'#0a3a2a', ok?'#FFD700':'#3a2a00', 15, 0.8);
  const bee = beeInSVG(beeX, beeY, { animate: ok, glow: ok });
  garden(el, ok, flowers + bee, badge, color);
}

/* Legado — compatibilidade com chamadas antigas */
function gardenScene(el, ok, badge, color = '#FFD700') {
  sceneDefault(el, ok, badge, color);
}
function sceneCenter(el, content) {
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  el.innerHTML = content;
}
function sceneBadge(label, color) {
  return `<span style="background:${color};color:#111;padding:4px 12px;border-radius:20px;font-size:0.85rem;font-weight:700;">${label}</span>`;
}

/** @type {Array<Object>} */
const LEVELS = [
  /* ========== HTML — INICIANTE (20 níveis) ========== */
  {
    id:'hi01', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Título principal',
    instruction:'Use a tag <code>&lt;h1&gt;</code> para criar o título: <strong>Olá, Mundo!</strong>',
    hint:'<h1>Olá, Mundo!</h1>',
    filename:'index.html', placeholder:'',
    validate: c => /<h1[^>]*>\s*Olá,\s*Mundo!\s*<\/h1>/i.test(c),
    scene(el, ok) {
  // h1 = abelha grande centralizada (tamanho grande = h1)
  const bee = beeInSVG(160, ok?105:80, {scale: ok?1.1:0.72, animate:ok, glow:ok});
  const f1 = flower(80, 118,'#ff6b9d','#FFD700',18,0.85);
  const f2 = flower(240,118,'#a855f7','#FFD700',18,0.85);
  garden(el, ok, f1+f2+bee, 'h1 ✓', '#FFD700');
}
  },
  {
    id:'hi02', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Parágrafo',
    instruction:'Crie um <code>&lt;p&gt;</code> com o texto: <strong>Aprendendo HTML!</strong>',
    hint:'<p>Aprendendo HTML!</p>',
    filename:'index.html', placeholder:'',
    validate: c => /<p[^>]*>\s*Aprendendo HTML!\s*<\/p>/i.test(c),
    scene(el, ok) {
  // p = abelha voando em linha de texto (menorzinha)
  const bee = beeInSVG(160, ok?100:80, {scale:0.65, animate:ok, glow:ok});
  const f = flower(160,120,'#34d399','#FFD700',15,0.8);
  garden(el, ok, f+bee, 'p ✓', '#FFD700');
}
  },
  {
    id:'hi03', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Link simples',
    instruction:'Crie um link com <code>&lt;a href="https://developer.mozilla.org"&gt;</code> e texto: <strong>MDN Docs</strong>',
    hint:'<a href="https://developer.mozilla.org">MDN Docs</a>',
    filename:'index.html', placeholder:'',
    validate: c => /<a[^>]*href=["']https:\/\/developer\.mozilla\.org["'][^>]*>\s*MDN Docs\s*<\/a>/i.test(c),
    scene(el, ok) {
  // link = abelha voando até a flor à direita (como um link que te leva a algum lugar)
  const beeX = ok ? 252 : 60;
  const bee = beeInSVG(beeX, 105, {animate:ok, glow:ok});
  const f = flower(264, 112,'#ff6b9d','#FFD700',22,0.95);
  const trail = ok ? '<line x1="60" y1="110" x2="252" y2="108" stroke="#FFD700" stroke-width="1" stroke-dasharray="6 4" opacity="0.5"/>' : '';
  garden(el, ok, f+trail+bee, 'a href ✓', '#FFD700');
}
  },
  {
    id:'hi04', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Imagem',
    instruction:'Adicione uma imagem: <code>&lt;img src="abelha.png" alt="abelha"&gt;</code>',
    hint:'<img src="abelha.png" alt="abelha">',
    filename:'index.html', placeholder:'',
    validate: c => /<img[^>]*src=["']abelha\.png["'][^>]*alt=["']abelha["'][^>]*>/i.test(c) || /<img[^>]*alt=["']abelha["'][^>]*src=["']abelha\.png["'][^>]*>/i.test(c),
    scene(el, ok) {
  // img = abelha aparece dentro de um "frame" de foto
  const frame = ok
    ? '<rect x="110" y="62" width="100" height="80" rx="6" fill="none" stroke="#FFD700" stroke-width="2.5" stroke-dasharray="6 3"/>'
    : '<rect x="110" y="62" width="100" height="80" rx="6" fill="none" stroke="#333" stroke-width="1.5" stroke-dasharray="4 4"/>';
  const bee = beeInSVG(160, ok?100:110, {animate:ok, glow:ok});
  const f = flower(160, 125,'#ff6b9d','#FFD700',10,0.7);
  garden(el, ok, frame+f+bee, 'img ✓', '#FFD700');
}
  },
  {
    id:'hi05', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Lista não-ordenada',
    instruction:'Crie uma <code>&lt;ul&gt;</code> com dois <code>&lt;li&gt;</code>: <strong>HTML</strong> e <strong>CSS</strong>',
    hint:'<ul><li>HTML</li><li>CSS</li></ul>',
    filename:'index.html', placeholder:'',
    validate: c => /<ul[^>]*>[\s\S]*<li[^>]*>\s*HTML\s*<\/li>[\s\S]*<li[^>]*>\s*CSS\s*<\/li>[\s\S]*<\/ul>/i.test(c),
    scene(el, ok) {
  // ul = 3 flores lado a lado (lista com bullets)
  const f1 = flower(80,  118, ok?'#ff6b9d':'#552233','#FFD700',22,0.9);
  const f2 = flower(160, 118, ok?'#a855f7':'#3a1a55','#FFD700',22,0.9);
  const f3 = flower(240, 118, ok?'#34d399':'#0a3a2a','#FFD700',22,0.9);
  const dots = ok ? '<circle cx="24" cy="75" r="3" fill="#FFD700"/><circle cx="24" cy="95" r="3" fill="#FFD700"/><circle cx="24" cy="115" r="3" fill="#FFD700"/>' : '';
  const bee = beeInSVG(160, ok?90:80, {animate:ok, glow:ok});
  garden(el, ok, f1+f2+f3+dots+bee, 'ul > li ✓', '#FFD700');
}
  },
  {
    id:'hi06', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Lista ordenada',
    instruction:'Crie uma <code>&lt;ol&gt;</code> com dois <code>&lt;li&gt;</code>: <strong>Primeiro</strong> e <strong>Segundo</strong>',
    hint:'<ol><li>Primeiro</li><li>Segundo</li></ol>',
    filename:'index.html', placeholder:'',
    validate: c => /<ol[^>]*>[\s\S]*<li[^>]*>\s*Primeiro\s*<\/li>[\s\S]*<li[^>]*>\s*Segundo\s*<\/li>[\s\S]*<\/ol>/i.test(c),
    scene(el, ok) {
  // ol = flores numeradas em sequência
  const f1 = flower(70,  118,'#fbbf24','#FFD700',22,0.8);
  const f2 = flower(160, 118,'#f97316','#FFD700',22,0.9);
  const f3 = flower(250, 118,'#ef4444','#FFD700',22,1.0);
  const nums = ok
    ? '<text x="56" y="115" fill="#FFD700" font-size="10" font-weight="bold">1</text><text x="146" y="115" fill="#FFD700" font-size="10" font-weight="bold">2</text><text x="236" y="115" fill="#FFD700" font-size="10" font-weight="bold">3</text>'
    : '';
  const bee = beeInSVG(ok?160:40, 85, {animate:ok, glow:ok});
  garden(el, ok, f1+f2+f3+nums+bee, 'ol ✓', '#f97316');
}
  },
  {
    id:'hi07', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Negrito e itálico',
    instruction:'Escreva: <code>&lt;b&gt;negrito&lt;/b&gt;</code> e <code>&lt;i&gt;itálico&lt;/i&gt;</code>',
    hint:'<b>negrito</b> e <i>itálico</i>',
    filename:'index.html', placeholder:'',
    validate: c => /<b[^>]*>negrito<\/b>/i.test(c) && /<i[^>]*>it[áa]lico<\/i>/i.test(c),
    scene(el, ok) {
  // b + i = abelha fica em negrito (maior/mais intensa) ou itálico (inclinada)
  const bee = beeInSVG(160, 100, {scale: ok?0.9:0.72, rotate: ok?0:12, animate:ok, glow:ok});
  const label = ok ? '<text x="100" y="60" fill="#FFD700" font-size="13" font-weight="bold" font-style="italic">b + i ✓</text>' : '';
  const f = flower(160,120,'#FFD700','#ff9c00',15,0.75);
  garden(el, ok, f+label+bee, 'b + i ✓', '#FFD700');
}
  },
  {
    id:'hi08', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Divisão com div',
    instruction:'Envolva um <code>&lt;p&gt;</code> dentro de uma <code>&lt;div&gt;</code>',
    hint:'<div><p>Texto aqui</p></div>',
    filename:'index.html', placeholder:'',
    validate: c => /<div[^>]*>[\s\S]*<p[^>]*>[\s\S]*<\/p>[\s\S]*<\/div>/i.test(c),
    scene(el, ok) {
  // div = abelha dentro de uma caixa (container)
  const box = ok
    ? '<rect x="95" y="65" width="130" height="75" rx="8" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="1.5"/>'
    : '<rect x="95" y="65" width="130" height="75" rx="8" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?100:80, {animate:ok, glow:ok});
  const f = flower(160,120,'#34d399','#FFD700',15,0.8);
  garden(el, ok, box+f+bee, 'div ✓', '#FFD700');
}
  },
  {
    id:'hi09', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Input de texto',
    instruction:'Crie um <code>&lt;input type="text" placeholder="Seu nome"&gt;</code>',
    hint:'<input type="text" placeholder="Seu nome">',
    filename:'index.html', placeholder:'',
    validate: c => /<input[^>]*type=["']text["'][^>]*placeholder=["']Seu nome["'][^>]*>/i.test(c) || /<input[^>]*placeholder=["']Seu nome["'][^>]*type=["']text["'][^>]*>/i.test(c),
    scene(el, ok) {
  // input = abelha paira sobre uma linha de input
  const inp = ok
    ? '<rect x="80" y="120" width="160" height="16" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.5"/><line x1="88" y1="128" x2="110" y2="128" stroke="#FFD700" stroke-width="2" stroke-linecap="round"/>'
    : '<rect x="80" y="120" width="160" height="16" rx="4" fill="rgba(255,255,255,0.04)" stroke="#444" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?95:80, {animate:ok, glow:ok});
  garden(el, ok, inp+bee, 'input ✓', '#FFD700');
}
  },
  {
    id:'hi10', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Botão',
    instruction:'Crie um <code>&lt;button&gt;</code> com o texto: <strong>Clique aqui</strong>',
    hint:'<button>Clique aqui</button>',
    filename:'index.html', placeholder:'',
    validate: c => /<button[^>]*>\s*Clique aqui\s*<\/button>/i.test(c),
    scene(el, ok) {
  // button = abelha senta sobre um botão
  const btn = ok
    ? '<rect x="106" y="118" width="108" height="24" rx="12" fill="#5C3D7A" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="134" text-anchor="middle" fill="#FFD700" font-size="10" font-weight="bold">Clique aqui</text>'
    : '<rect x="106" y="118" width="108" height="24" rx="12" fill="#1a1a2a" stroke="#333" stroke-width="1"/><text x="160" y="134" text-anchor="middle" fill="#444" font-size="10">Clique aqui</text>';
  const bee = beeInSVG(160, ok?108:80, {animate:false, glow:ok, scale: ok?0.72:0.72});
  garden(el, ok, btn+bee, 'button ✓', '#FFD700');
}
  },
  {
    id:'hi11', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Quebra de linha',
    instruction:'Use <code>&lt;br&gt;</code> para separar duas linhas de texto dentro de um <code>&lt;p&gt;</code>',
    hint:'<p>Linha 1<br>Linha 2</p>',
    filename:'index.html', placeholder:'',
    validate: c => /<p[^>]*>[\s\S]*<br\s*\/?>[\s\S]*<\/p>/i.test(c),
    scene(el, ok) {
  // br = duas abelhas em linhas separadas
  const bee1 = beeInSVG(160, 82, {scale:0.65, animate:ok});
  const bee2 = beeInSVG(160, ok?112:85, {scale:0.65, animate:ok, glow:ok});
  const sep = ok ? '<line x1="100" y1="97" x2="220" y2="97" stroke="#FFD700" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.5"/>' : '';
  const f = flower(160,125,'#ff6b9d','#FFD700',12,0.75);
  garden(el, ok, f+sep+bee1+bee2, 'br ✓', '#FFD700');
}
  },
  {
    id:'hi12', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Linha horizontal',
    instruction:'Use <code>&lt;hr&gt;</code> para criar uma linha divisória',
    hint:'<p>Acima</p><hr><p>Abaixo</p>',
    filename:'index.html', placeholder:'',
    validate: c => /<hr\s*\/?>/i.test(c),
    scene(el, ok) {
  // hr = linha horizontal dividindo o jardim
  const hr = ok
    ? '<line x1="30" y1="100" x2="290" y2="100" stroke="#FFD700" stroke-width="2" opacity="0.6"/>'
    : '<line x1="30" y1="100" x2="290" y2="100" stroke="#333" stroke-width="1" opacity="0.4"/>';
  const bee = beeInSVG(160, ok?78:80, {animate:ok, glow:ok});
  const f1 = flower(70, 120,'#ff6b9d','#FFD700',18,0.8);
  const f2 = flower(250,120,'#a855f7','#FFD700',18,0.8);
  garden(el, ok, hr+f1+f2+bee, 'hr ✓', '#FFD700');
}
  },
  {
    id:'hi13', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Span inline',
    instruction:'Use <code>&lt;span&gt;</code> para envolver a palavra <strong>abelha</strong> dentro de um parágrafo',
    hint:'<p>A <span>abelha</span> voa.</p>',
    filename:'index.html', placeholder:'',
    validate: c => /<span[^>]*>\s*abelha\s*<\/span>/i.test(c),
    scene(el, ok) {
  // span = abelha envolvida por um círculo de destaque
  const ring = ok
    ? '<circle cx="160" cy="97" r="32" fill="none" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"><animateTransform attributeName="transform" type="rotate" from="0 160 97" to="360 160 97" dur="8s" repeatCount="indefinite"/></circle>'
    : '';
  const bee = beeInSVG(160, 97, {animate:ok, glow:ok});
  const f = flower(160,125,'#34d399','#FFD700',15,0.75);
  garden(el, ok, f+ring+bee, 'span ✓', '#FFD700');
}
  },
  {
    id:'hi14', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Título h2',
    instruction:'Crie um <code>&lt;h2&gt;</code> com o texto: <strong>Seção 1</strong>',
    hint:'<h2>Seção 1</h2>',
    filename:'index.html', placeholder:'',
    validate: c => /<h2[^>]*>\s*Seção 1\s*<\/h2>/i.test(c),
    scene(el, ok) {
  // h2 = abelha um pouco menor que h1
  const bee = beeInSVG(160, ok?103:80, {scale:ok?0.85:0.72, animate:ok, glow:ok});
  const f1 = flower(70,118,'#ff6b9d','#FFD700',20,0.85); const f2 = flower(250,118,'#a855f7','#FFD700',20,0.85);
  garden(el, ok, f1+f2+bee, 'h2 ✓', '#FFD700');
}
  },
  {
    id:'hi15', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Comentário HTML',
    instruction:'Escreva um comentário HTML: <code>&lt;!-- meu comentário --&gt;</code>',
    hint:'<!-- meu comentário -->',
    filename:'index.html', placeholder:'',
    validate: c => /<!--[\s\S]*-->/.test(c),
    scene(el, ok) {
  // comment = abelha aparece dentro de uma borbulha de fala
  const bubble = ok
    ? '<ellipse cx="160" cy="82" rx="60" ry="25" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.2"/><polygon points="145,107 155,107 148,118" fill="rgba(255,215,0,0.15)" stroke="#FFD700" stroke-width="1.2"/>'
    : '<ellipse cx="160" cy="82" rx="60" ry="25" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?82:80, {animate:ok, glow:ok});
  const f = flower(160,126,'#34d399','#FFD700',12,0.7);
  garden(el, ok, bubble+f+bee, '<!-- --> ✓', '#FFD700');
}
  },
  {
    id:'hi16', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Tabela simples',
    instruction:'Crie uma tabela com <code>&lt;table&gt;</code>, uma linha <code>&lt;tr&gt;</code> e duas células <code>&lt;td&gt;</code>',
    hint:'<table><tr><td>A</td><td>B</td></tr></table>',
    filename:'index.html', placeholder:'',
    validate: c => /<table[^>]*>[\s\S]*<tr[^>]*>[\s\S]*<td[^>]*>[\s\S]*<\/td>[\s\S]*<td[^>]*>[\s\S]*<\/td>[\s\S]*<\/tr>[\s\S]*<\/table>/i.test(c),
    scene(el, ok) {
  // table = 2x2 flores em grade (tabela)
  const f1 = flower(90,  100,'#ff6b9d','#FFD700',10,0.8); const f2 = flower(230, 100,'#a855f7','#FFD700',10,0.8);
  const f3 = flower(90,  128,'#34d399','#FFD700',10,0.8); const f4 = flower(230, 128,'#fbbf24','#FFD700',10,0.8);
  const grid = ok ? '<rect x="70" y="85" width="180" height="60" rx="4" fill="none" stroke="#FFD700" stroke-width="0.8" opacity="0.4"/><line x1="160" y1="85" x2="160" y2="145" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/><line x1="70" y1="115" x2="250" y2="115" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/>' : '';
  const bee = beeInSVG(160, ok?68:65, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, grid+f1+f2+f3+f4+bee, 'table ✓', '#FFD700');
}
  },
  {
    id:'hi17', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Checkbox',
    instruction:'Crie um <code>&lt;input type="checkbox"&gt;</code> com um <code>&lt;label&gt;</code> "Aceito os termos"',
    hint:'<label><input type="checkbox"> Aceito os termos</label>',
    filename:'index.html', placeholder:'',
    validate: c => /<input[^>]*type=["']checkbox["'][^>]*>/i.test(c) && /Aceito os termos/i.test(c),
    scene(el, ok) {
  // checkbox = abelha com um "check" brilhante ao lado
  const check = ok
    ? '<rect x="125" y="78" width="20" height="20" rx="4" fill="rgba(255,215,0,0.15)" stroke="#FFD700" stroke-width="2"/><polyline points="129,88 133,93 142,82" fill="none" stroke="#FFD700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<rect x="125" y="78" width="20" height="20" rx="4" fill="rgba(255,255,255,0.04)" stroke="#444" stroke-width="1"/>';
  const bee = beeInSVG(180, ok?88:80, {animate:ok, glow:ok});
  const f = flower(160,124,'#34d399','#FFD700',15,0.8);
  garden(el, ok, check+f+bee, 'checkbox ✓', '#FFD700');
}
  },
  {
    id:'hi18', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Select / dropdown',
    instruction:'Crie um <code>&lt;select&gt;</code> com duas opções: <strong>HTML</strong> e <strong>CSS</strong>',
    hint:'<select><option>HTML</option><option>CSS</option></select>',
    filename:'index.html', placeholder:'',
    validate: c => /<select[^>]*>[\s\S]*<option[^>]*>\s*HTML\s*<\/option>[\s\S]*<option[^>]*>\s*CSS\s*<\/option>[\s\S]*<\/select>/i.test(c),
    scene(el, ok) {
  // select = abelha dentro de um dropdown
  const sel = ok
    ? '<rect x="95" y="110" width="130" height="22" rx="4" fill="rgba(92,61,122,0.4)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="125" text-anchor="middle" fill="#FFD700" font-size="9">HTML ▾</text>'
    : '<rect x="95" y="110" width="130" height="22" rx="4" fill="rgba(255,255,255,0.04)" stroke="#444" stroke-width="1"/><text x="160" y="125" text-anchor="middle" fill="#444" font-size="9">Selecione ▾</text>';
  const bee = beeInSVG(160, ok?90:80, {animate:ok, glow:ok});
  garden(el, ok, sel+bee, 'select ✓', '#a855f7');
}
  },
  {
    id:'hi19', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Área de texto',
    instruction:'Crie um <code>&lt;textarea rows="4" cols="30"&gt;</code>',
    hint:'<textarea rows="4" cols="30"></textarea>',
    filename:'index.html', placeholder:'',
    validate: c => /<textarea[^>]*rows=["']4["'][^>]*cols=["']30["'][^>]*>/i.test(c) || /<textarea[^>]*cols=["']30["'][^>]*rows=["']4["'][^>]*>/i.test(c),
    scene(el, ok) {
  // textarea = abelha pairando sobre uma área de texto maior
  const ta = ok
    ? '<rect x="75" y="108" width="170" height="36" rx="5" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="1.5"/><line x1="86" y1="120" x2="155" y2="120" stroke="#FFD700" stroke-width="1" opacity="0.5"/><line x1="86" y1="129" x2="135" y2="129" stroke="#FFD700" stroke-width="1" opacity="0.4"/>'
    : '<rect x="75" y="108" width="170" height="36" rx="5" fill="rgba(255,255,255,0.03)" stroke="#444" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?90:78, {animate:ok, glow:ok});
  garden(el, ok, ta+bee, 'textarea ✓', '#FFD700');
}
  },
  {
    id:'hi20', trail:'html', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Estrutura básica HTML5',
    instruction:'Escreva a estrutura mínima HTML5: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> e <code>&lt;body&gt;</code>',
    hint:'<!DOCTYPE html><html><head><title>Título</title></head><body></body></html>',
    filename:'index.html', placeholder:'',
    validate: c => /<!DOCTYPE\s+html>/i.test(c) && /<html[\s>]/i.test(c) && /<head[\s>]/i.test(c) && /<body[\s>]/i.test(c),
    scene(el, ok) {
  // full HTML5 structure = abelha com "coroa" de tags ao redor
  const crown = ok
    ? '<text x="80"  y="72" fill="#FFD700" font-size="8" opacity="0.7">&lt;!DOCTYPE&gt;</text><text x="210" y="72" fill="#FFD700" font-size="8" opacity="0.7">&lt;html&gt;</text><text x="90" y="138" fill="#FFD700" font-size="8" opacity="0.7">&lt;head&gt;</text><text x="190" y="138" fill="#FFD700" font-size="8" opacity="0.7">&lt;body&gt;</text>'
    : '';
  const bee = beeInSVG(160, ok?100:80, {animate:ok, glow:ok, scale:0.85});
  const f = flower(160,122,'#ff6b9d','#FFD700',14,0.8);
  garden(el, ok, crown+f+bee, 'HTML5 ✓', '#FFD700');
}
  },
  /* ========== HTML — INTERMEDIÁRIO (20 níveis) ========== */
  {
    id:'hm01', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Formulário com action',
    instruction:'Crie um <code>&lt;form action="/enviar" method="post"&gt;</code> com um input e um botão submit',
    hint:'<form action="/enviar" method="post"><input type="text"><button type="submit">Enviar</button></form>',
    filename:'index.html', placeholder:'',
    validate: c => /<form[^>]*action=["']\/enviar["'][^>]*method=["']post["'][^>]*>/i.test(c) && /<button[^>]*type=["']submit["'][^>]*>/i.test(c),
    scene(el, ok) {
  // form com action POST = abelha voa até o botão submit
  const btn = ok
    ? '<rect x="118" y="118" width="84" height="20" rx="10" fill="#5C3D7A" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="132" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">ENVIAR</text>'
    : '<rect x="118" y="118" width="84" height="20" rx="10" fill="#1a1a2a" stroke="#444" stroke-width="1"/><text x="160" y="132" text-anchor="middle" fill="#444" font-size="9">ENVIAR</text>';
  const bee = beeInSVG(ok?160:60, ok?108:85, {animate:ok, glow:ok});
  garden(el, ok, btn+bee, 'form POST ✓', '#a855f7');
}
  },
  {
    id:'hm02', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Input com label associado',
    instruction:'Use <code>for</code> e <code>id</code> para associar um <code>&lt;label&gt;</code> a um <code>&lt;input&gt;</code> com id "email"',
    hint:'<label for="email">E-mail:</label><input type="email" id="email">',
    filename:'index.html', placeholder:'',
    validate: c => /<label[^>]*for=["']email["'][^>]*>/i.test(c) && /<input[^>]*id=["']email["'][^>]*>/i.test(c),
    scene(el, ok) {
  // label+for = abelha liga dois elementos com uma linha
  const lbl = '<rect x="54" y="88" width="60" height="18" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.2"/><text x="84" y="100" text-anchor="middle" fill="#FFD700" font-size="8">Label</text>';
  const inp = '<rect x="196" y="88" width="70" height="18" rx="4" fill="rgba(92,61,122,0.3)" stroke="#a855f7" stroke-width="1.2"/><text x="231" y="100" text-anchor="middle" fill="#a855f7" font-size="8">Input</text>';
  const line = ok ? '<line x1="114" y1="97" x2="196" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/>' : '';
  const bee = beeInSVG(ok?155:160, ok?80:75, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, lbl+inp+line+bee, 'for === id ✓', '#FFD700');
}
  },
  {
    id:'hm03', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Tabela com cabeçalho',
    instruction:'Crie uma tabela com <code>&lt;thead&gt;</code> + <code>&lt;th&gt;</code> e <code>&lt;tbody&gt;</code> + <code>&lt;td&gt;</code>',
    hint:'<table><thead><tr><th>Nome</th></tr></thead><tbody><tr><td>Ana</td></tr></tbody></table>',
    filename:'index.html', placeholder:'',
    validate: c => /<thead[\s>]/i.test(c) && /<th[\s>]/i.test(c) && /<tbody[\s>]/i.test(c),
    scene(el, ok) {
  // checkbox = abelha com check marcado
  const box = ok
    ? '<rect x="128" y="90" width="24" height="24" rx="5" fill="rgba(255,215,0,0.15)" stroke="#FFD700" stroke-width="2"/><polyline points="133,102 138,108 150,94" fill="none" stroke="#FFD700" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<rect x="128" y="90" width="24" height="24" rx="5" fill="rgba(255,255,255,0.04)" stroke="#444" stroke-width="1.5"/>';
  const bee = beeInSVG(190, ok?102:80, {scale:0.7, animate:ok, glow:ok});
  garden(el, ok, box+bee, 'checkbox ✓', '#FFD700');
}
  },
  {
    id:'hm04', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Link abre em nova aba',
    instruction:'Crie um link com <code>target="_blank"</code> e <code>rel="noopener noreferrer"</code>',
    hint:'<a href="https://google.com" target="_blank" rel="noopener noreferrer">Google</a>',
    filename:'index.html', placeholder:'',
    validate: c => /<a[^>]*target=["']_blank["'][^>]*>/i.test(c) && /rel=["']noopener/i.test(c),
    scene(el, ok) {
  // radio: duas abelhas onde apenas uma está "selecionada"
  const r1 = ok
    ? '<circle cx="110" cy="97" r="9" fill="none" stroke="#FFD700" stroke-width="2"/><circle cx="110" cy="97" r="4" fill="#FFD700"/>'
    : '<circle cx="110" cy="97" r="9" fill="none" stroke="#444" stroke-width="1.5"/><circle cx="110" cy="97" r="4" fill="none"/>';
  const r2 = '<circle cx="210" cy="97" r="9" fill="none" stroke="#444" stroke-width="1.5"/>';
  const bee1 = beeInSVG(110, ok?78:80, {scale:0.65, animate:ok, glow:ok});
  const bee2 = beeInSVG(210, 78, {scale:0.65, animate:false, wing:'#555'});
  garden(el, ok, r1+r2+bee1+bee2, '2×radio name ✓', '#FFD700');
}
  },
  {
    id:'hm05', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Input obrigatório',
    instruction:'Adicione o atributo <code>required</code> a um <code>&lt;input type="email"&gt;</code>',
    hint:'<input type="email" required>',
    filename:'index.html', placeholder:'',
    validate: c => /<input[^>]*type=["']email["'][^>]*required[^>]*>/i.test(c) || /<input[^>]*required[^>]*type=["']email["'][^>]*>/i.test(c),
    scene(el, ok) {
  // select = abelha pousada em um dropdown aberto
  const sel = ok
    ? '<rect x="85" y="98" width="150" height="50" rx="5" fill="rgba(20,15,40,0.9)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="114" text-anchor="middle" fill="#FFD700" font-size="8.5" font-weight="bold">HTML</text><line x1="95" y1="118" x2="225" y2="118" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/><text x="160" y="130" text-anchor="middle" fill="#888" font-size="8">CSS</text><line x1="95" y1="133" x2="225" y2="133" stroke="#444" stroke-width="0.5" opacity="0.4"/><text x="160" y="142" text-anchor="middle" fill="#888" font-size="8">JS</text>'
    : '<rect x="85" y="112" width="150" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="#444" stroke-width="1"/><text x="160" y="126" text-anchor="middle" fill="#444" font-size="8">Selecione ▾</text>';
  const bee = beeInSVG(220, ok?107:80, {scale:0.65, animate:false, glow:ok});
  garden(el, ok, sel+bee, 'select ✓', '#a855f7');
}
  },
  {
    id:'hm06', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Datalist (autocomplete)',
    instruction:'Crie um <code>&lt;input list="frutas"&gt;</code> com <code>&lt;datalist id="frutas"&gt;</code> e 2 opções',
    hint:'<input list="frutas"><datalist id="frutas"><option value="Maçã"><option value="Uva"></datalist>',
    filename:'index.html', placeholder:'',
    validate: c => /<input[^>]*list=["']frutas["'][^>]*>/i.test(c) && /<datalist[^>]*id=["']frutas["'][^>]*>/i.test(c),
    scene(el, ok) {
  // textarea
  const ta = ok
    ? '<rect x="65" y="98" width="190" height="46" rx="6" fill="rgba(255,215,0,0.06)" stroke="#FFD700" stroke-width="1.5"/><line x1="78" y1="112" x2="188" y2="112" stroke="#FFD700" stroke-width="1" opacity="0.5"/><line x1="78" y1="121" x2="160" y2="121" stroke="#FFD700" stroke-width="1" opacity="0.4"/><line x1="78" y1="130" x2="140" y2="130" stroke="#FFD700" stroke-width="1" opacity="0.3"/>'
    : '<rect x="65" y="98" width="190" height="46" rx="6" fill="rgba(255,255,255,0.03)" stroke="#444" stroke-width="1"/>';
  const bee = beeInSVG(ok?218:160, ok?88:75, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, ta+bee, 'textarea ✓', '#FFD700');
}
  },
  {
    id:'hm07', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Fieldset e legend',
    instruction:'Envolva inputs em um <code>&lt;fieldset&gt;</code> com <code>&lt;legend&gt;Dados pessoais&lt;/legend&gt;</code>',
    hint:'<fieldset><legend>Dados pessoais</legend><input type="text"></fieldset>',
    filename:'index.html', placeholder:'',
    validate: c => /<fieldset[\s>]/i.test(c) && /<legend[^>]*>\s*Dados pessoais\s*<\/legend>/i.test(c),
    scene(el, ok) {
  // table com thead
  const tbl = ok
    ? '<rect x="65" y="82" width="190" height="60" rx="4" fill="rgba(20,15,40,0.8)" stroke="#FFD700" stroke-width="1.2"/><rect x="65" y="82" width="190" height="18" rx="4" fill="rgba(92,61,122,0.5)"/><text x="128" y="94" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">Nome</text><line x1="191" y1="82" x2="191" y2="142" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/><text x="224" y="94" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">Cor</text><line x1="65" y1="100" x2="255" y2="100" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/><text x="128" y="114" text-anchor="middle" fill="#aaa" font-size="7.5">Rosa</text><text x="224" y="114" text-anchor="middle" fill="#aaa" font-size="7.5">🌸</text><line x1="65" y1="120" x2="255" y2="120" stroke="#444" stroke-width="0.4" opacity="0.4"/><text x="128" y="133" text-anchor="middle" fill="#aaa" font-size="7.5">Mel</text><text x="224" y="133" text-anchor="middle" fill="#aaa" font-size="7.5">🍯</text>'
    : '<rect x="65" y="82" width="190" height="60" rx="4" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(ok?298:160, ok?91:75, {scale:0.6, animate:ok, glow:ok});
  garden(el, ok, tbl+bee, 'thead/tbody ✓', '#FFD700');
}
  },
  {
    id:'hm08', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Section e article',
    instruction:'Crie uma <code>&lt;section&gt;</code> contendo um <code>&lt;article&gt;</code> com um <code>&lt;h2&gt;</code>',
    hint:'<section><article><h2>Título</h2></article></section>',
    filename:'index.html', placeholder:'',
    validate: c => /<section[\s>]/i.test(c) && /<article[\s>]/i.test(c) && /<h2[\s>]/i.test(c),
    scene(el, ok) {
  // section > article
  const outer = ok ? '<rect x="50" y="72" width="220" height="80" rx="8" fill="rgba(255,215,0,0.04)" stroke="#FFD700" stroke-width="1" stroke-dasharray="6 3"/><text x="64" y="86" fill="#FFD700" font-size="7.5" opacity="0.7">section</text>' : '';
  const inner = ok ? '<rect x="70" y="92" width="180" height="50" rx="5" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="1"/><text x="84" y="104" fill="#a855f7" font-size="7.5" opacity="0.7">article</text>' : '';
  const bee = beeInSVG(160, ok?115:80, {scale:0.65, animate:ok, glow:ok});
  const f = flower(160,125,'#a855f7','#FFD700',12,0.7);
  garden(el, ok, outer+inner+f+bee, 'section>article ✓', '#a855f7');
}
  },
  {
    id:'hm09', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Nav com links',
    instruction:'Crie um <code>&lt;nav&gt;</code> com uma <code>&lt;ul&gt;</code> de 3 links de navegação',
    hint:'<nav><ul><li><a href="/">Início</a></li><li><a href="/sobre">Sobre</a></li><li><a href="/contato">Contato</a></li></ul></nav>',
    filename:'index.html', placeholder:'',
    validate: c => /<nav[\s>]/i.test(c) && (c.match(/<a\s/gi)||[]).length >= 3,
    scene(el, ok) {
  // nav com 3 links = abelha paira em cima da nav bar
  const nav = ok
    ? '<rect x="30" y="106" width="260" height="22" rx="5" fill="rgba(92,61,122,0.4)" stroke="#FFD700" stroke-width="1.2"/><text x="90" y="120" text-anchor="middle" fill="#FFD700" font-size="8.5">Início</text><text x="160" y="120" text-anchor="middle" fill="#FFD700" font-size="8.5">Sobre</text><text x="230" y="120" text-anchor="middle" fill="#FFD700" font-size="8.5">Contato</text>'
    : '<rect x="30" y="106" width="260" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(ok?90:160, ok?94:80, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, nav+bee, 'nav ✓', '#a855f7');
}
  },
  {
    id:'hm10', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Header e Footer',
    instruction:'Crie um <code>&lt;header&gt;</code> com um <code>&lt;h1&gt;</code> e um <code>&lt;footer&gt;</code> com um parágrafo',
    hint:'<header><h1>Site</h1></header><footer><p>© 2025</p></footer>',
    filename:'index.html', placeholder:'',
    validate: c => /<header[\s>]/i.test(c) && /<footer[\s>]/i.test(c),
    scene(el, ok) {
  // header + footer
  const header = ok ? '<rect x="20" y="65" width="280" height="22" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.2"/><text x="160" y="79" text-anchor="middle" fill="#FFD700" font-size="9">header</text>' : '';
  const footer = ok ? '<rect x="20" y="130" width="280" height="18" rx="4" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="1"/><text x="160" y="142" text-anchor="middle" fill="#a855f7" font-size="8">footer</text>' : '';
  const bee = beeInSVG(160, ok?98:80, {animate:ok, glow:ok});
  const f = flower(160,118,'#34d399','#FFD700',8,0.7);
  garden(el, ok, header+footer+f+bee, 'header+footer ✓', '#FFD700');
}
  },
  {
    id:'hm11', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Input range',
    instruction:'Crie um <code>&lt;input type="range" min="0" max="100"&gt;</code>',
    hint:'<input type="range" min="0" max="100">',
    filename:'index.html', placeholder:'',
    validate: c => /<input[^>]*type=["']range["'][^>]*min=["']0["'][^>]*max=["']100["'][^>]*>/i.test(c) || /<input[^>]*min=["']0["'][^>]*max=["']100["'][^>]*type=["']range["'][^>]*>/i.test(c),
    scene(el, ok) {
  // range slider = abelha se move horizontalmente conforme o valor
  const beeX = ok ? 220 : 90;
  const thumb = ok ? `<circle cx="${beeX}" cy="118" r="7" fill="#FFD700"/><rect x="60" y="115" width="${beeX-60}" height="5" rx="2.5" fill="#FFD700" opacity="0.7"/>` : `<circle cx="90" cy="118" r="7" fill="#444"/><rect x="60" y="115" width="30" height="5" rx="2.5" fill="#333"/>`;
  const track = '<rect x="55" y="116" width="210" height="5" rx="2.5" fill="#222" stroke="#333" stroke-width="0.8"/>';
  const bee = beeInSVG(ok?220:90, ok?98:85, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, track+thumb+bee, 'range ✓', '#FFD700');
}
  },
  {
    id:'hm12', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Input de data',
    instruction:'Crie um <code>&lt;input type="date"&gt;</code> com um label "Data de nascimento"',
    hint:'<label>Data de nascimento<input type="date"></label>',
    filename:'index.html', placeholder:'',
    validate: c => /<input[^>]*type=["']date["'][^>]*>/i.test(c) && /Data de nascimento/i.test(c),
    scene(el, ok) {
  // date input = abelha paira sobre um calendário
  const cal = ok
    ? '<rect x="90" y="95" width="140" height="50" rx="6" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><rect x="90" y="95" width="140" height="16" rx="6" fill="rgba(92,61,122,0.5)"/><text x="160" y="106" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">Data de nascimento</text><text x="160" y="124" text-anchor="middle" fill="#888" font-size="9">📅 dd/mm/aaaa</text>'
    : '<rect x="90" y="108" width="140" height="24" rx="5" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/><text x="160" y="122" text-anchor="middle" fill="#444" font-size="8">📅 data</text>';
  const bee = beeInSVG(ok?214:160, ok?85:75, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, cal+bee, 'date ✓', '#FFD700');
}
  },
  {
    id:'hm13', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Progress bar',
    instruction:'Crie um <code>&lt;progress value="70" max="100"&gt;</code>',
    hint:'<progress value="70" max="100"></progress>',
    filename:'index.html', placeholder:'',
    validate: c => /<progress[^>]*value=["']70["'][^>]*max=["']100["'][^>]*>/i.test(c) || /<progress[^>]*max=["']100["'][^>]*value=["']70["'][^>]*>/i.test(c),
    scene(el, ok) {
  // progress = abelha avança conforme a barra
  const pct = ok ? 0.7 : 0.15;
  const bar = `<rect x="55" y="112" width="210" height="14" rx="7" fill="#1a1a2a" stroke="#333" stroke-width="1"/><rect x="55" y="112" width="${210*pct}" height="14" rx="7" fill="${ok?'#FFD700':'#333'}"/>`;
  const bee = beeInSVG(55 + 210*pct, ok?96:90, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, bar+bee, 'progress 70% ✓', '#FFD700');
}
  },
  {
    id:'hm14', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Details e summary',
    instruction:'Crie um <code>&lt;details&gt;</code> com <code>&lt;summary&gt;Ver mais&lt;/summary&gt;</code> e um parágrafo oculto',
    hint:'<details><summary>Ver mais</summary><p>Conteúdo oculto</p></details>',
    filename:'index.html', placeholder:'',
    validate: c => /<details[\s>]/i.test(c) && /<summary[^>]*>\s*Ver mais\s*<\/summary>/i.test(c),
    scene(el, ok) {
  // details/summary = abelha aparece "saindo" de dentro de um painel recolhível
  const panel = ok
    ? '<rect x="70" y="82" width="180" height="58" rx="6" fill="rgba(255,215,0,0.06)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="98" text-anchor="middle" fill="#FFD700" font-size="8.5">▾ Ver mais</text><line x1="80" y1="104" x2="240" y2="104" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/>'
    : '<rect x="70" y="100" width="180" height="22" rx="6" fill="rgba(255,255,255,0.03)" stroke="#444" stroke-width="1"/><text x="160" y="114" text-anchor="middle" fill="#555" font-size="8.5">▸ Ver mais</text>';
  const bee = beeInSVG(160, ok?122:80, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, panel+bee, 'details ✓', '#FFD700');
}
  },
  {
    id:'hm15', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Atributo data-*',
    instruction:'Adicione <code>data-id="42"</code> a um elemento <code>&lt;div&gt;</code>',
    hint:'<div data-id="42">Produto</div>',
    filename:'index.html', placeholder:'',
    validate: c => /<div[^>]*data-id=["']42["'][^>]*>/i.test(c),
    scene(el, ok) {
  // data-* = abelha com uma "etiqueta" de dados
  const tag = ok
    ? '<rect x="115" y="58" width="90" height="18" rx="4" fill="rgba(92,61,122,0.5)" stroke="#FFD700" stroke-width="1"/><text x="160" y="70" text-anchor="middle" fill="#FFD700" font-size="7.5">data-id="42"</text><line x1="160" y1="76" x2="160" y2="84" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2"/>'
    : '';
  const bee = beeInSVG(160, ok?95:80, {animate:ok, glow:ok});
  const f = flower(160,122,'#fbbf24','#FFD700',15,0.8);
  garden(el, ok, tag+f+bee, 'data-* ✓', '#a855f7');
}
  },
  {
    id:'hm16', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Meta charset e viewport',
    instruction:'Dentro de um <code>&lt;head&gt;</code>, adicione <code>&lt;meta charset="UTF-8"&gt;</code> e <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code>',
    hint:'<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>',
    filename:'index.html', placeholder:'',
    validate: c => /<meta[^>]*charset=["']UTF-8["'][^>]*>/i.test(c) && /<meta[^>]*name=["']viewport["'][^>]*>/i.test(c),
    scene(el, ok) {
  // meta charset + viewport = abelha dentro de uma "tela" de device
  const device = ok
    ? '<rect x="100" y="64" width="120" height="80" rx="8" fill="rgba(20,15,40,0.9)" stroke="#FFD700" stroke-width="1.5"/><rect x="112" y="72" width="96" height="64" rx="4" fill="rgba(255,215,0,0.05)"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="7">charset UTF-8</text><text x="160" y="97" text-anchor="middle" fill="#a855f7" font-size="6.5">width=device-width</text>'
    : '<rect x="100" y="72" width="120" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?112:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, device+bee, 'meta ✓', '#FFD700');
}
  },
  {
    id:'hm17', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Link de CSS externo',
    instruction:'Adicione um <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> no <code>&lt;head&gt;</code>',
    hint:'<head><link rel="stylesheet" href="style.css"></head>',
    filename:'index.html', placeholder:'',
    validate: c => /<link[^>]*rel=["']stylesheet["'][^>]*href=["']style\.css["'][^>]*>/i.test(c) || /<link[^>]*href=["']style\.css["'][^>]*rel=["']stylesheet["'][^>]*>/i.test(c),
    scene(el, ok) {
  // link CSS externo = abelha conectada à stylesheet por um fio
  const sheet = ok
    ? '<rect x="215" y="74" width="68" height="44" rx="5" fill="rgba(92,61,122,0.4)" stroke="#a855f7" stroke-width="1.5"/><text x="249" y="94" text-anchor="middle" fill="#a855f7" font-size="8" font-weight="bold">style.css</text><text x="249" y="106" text-anchor="middle" fill="#888" font-size="7">{ }</text>'
    : '<rect x="215" y="90" width="68" height="28" rx="5" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const wire = ok ? '<line x1="148" y1="97" x2="215" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/>' : '';
  const bee = beeInSVG(ok?118:160, ok?97:80, {animate:ok, glow:ok});
  garden(el, ok, sheet+wire+bee, 'link CSS ✓', '#a855f7');
}
  },
  {
    id:'hm18', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Script externo',
    instruction:'Adicione <code>&lt;script src="app.js" defer&gt;&lt;/script&gt;</code> no <code>&lt;head&gt;</code>',
    hint:'<head><script src="app.js" defer></script></head>',
    filename:'index.html', placeholder:'',
    validate: c => /<script[^>]*src=["']app\.js["'][^>]*defer[^>]*>/i.test(c) || /<script[^>]*defer[^>]*src=["']app\.js["'][^>]*>/i.test(c),
    scene(el, ok) {
  // script defer = abelha pusa ao lado de um arquivo .js
  const jsfile = ok
    ? '<rect x="205" y="72" width="72" height="48" rx="5" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.5"/><text x="241" y="92" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">app.js</text><text x="241" y="106" text-anchor="middle" fill="#888" font-size="7">defer</text>'
    : '<rect x="205" y="88" width="72" height="28" rx="5" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const wire = ok ? '<line x1="150" y1="95" x2="205" y2="95" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/>' : '';
  const bee = beeInSVG(ok?120:160, ok?95:80, {animate:ok, glow:ok});
  garden(el, ok, jsfile+wire+bee, 'script defer ✓', '#FFD700');
}
  },
  {
    id:'hm19', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Figura com legenda',
    instruction:'Use <code>&lt;figure&gt;</code> com <code>&lt;img&gt;</code> e <code>&lt;figcaption&gt;</code>',
    hint:'<figure><img src="foto.jpg" alt="foto"><figcaption>Legenda</figcaption></figure>',
    filename:'index.html', placeholder:'',
    validate: c => /<figure[\s>]/i.test(c) && /<figcaption[\s>]/i.test(c) && /<img[\s>]/i.test(c),
    scene(el, ok) {
  // figure + figcaption = moldura com abelha e legenda
  const frame = ok
    ? '<rect x="90" y="68" width="140" height="70" rx="6" fill="rgba(255,215,0,0.06)" stroke="#FFD700" stroke-width="1.5"/><rect x="90" y="122" width="140" height="16" rx="3" fill="rgba(92,61,122,0.4)"/><text x="160" y="133" text-anchor="middle" fill="#FFD700" font-size="7.5">Abelha do jardim</text>'
    : '<rect x="90" y="80" width="140" height="60" rx="6" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?95:90, {animate:ok, glow:ok});
  garden(el, ok, frame+bee, 'figure ✓', '#FFD700');
}
  },
  {
    id:'hm20', trail:'html', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'ARIA label',
    instruction:'Adicione <code>aria-label="fechar"</code> a um <code>&lt;button&gt;</code> com um ícone ×',
    hint:'<button aria-label="fechar">×</button>',
    filename:'index.html', placeholder:'',
    validate: c => /<button[^>]*aria-label=["']fechar["'][^>]*>/i.test(c),
    scene(el, ok) {
  // aria-label = abelha com label de acessibilidade flutuante
  const label = ok
    ? '<rect x="100" y="52" width="120" height="18" rx="9" fill="rgba(92,61,122,0.7)" stroke="#a855f7" stroke-width="1"/><text x="160" y="64" text-anchor="middle" fill="#fff" font-size="7.5">aria-label="fechar"</text><line x1="160" y1="70" x2="160" y2="78" stroke="#a855f7" stroke-width="1.2"/>'
    : '';
  const bee = beeInSVG(160, ok?90:80, {animate:ok, glow:ok});
  const f = flower(160,122,'#a855f7','#FFD700',15,0.8);
  garden(el, ok, label+f+bee, 'aria-label ✓', '#a855f7');
}
  },

  /* ========== HTML — AVANÇADO (20 níveis) ========== */
  {
    id:'ha01', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Template tag',
    instruction:'Use <code>&lt;template id="card-tpl"&gt;</code> com conteúdo interno e um script que clone e insira o template no body',
    hint:'<template id="card-tpl"><div>Card</div></template><script>document.body.appendChild(document.getElementById("card-tpl").content.cloneNode(true));</script>',
    filename:'index.html', placeholder:'',
    validate: c => /<template[^>]*id=["']card-tpl["'][^>]*>/i.test(c) && /cloneNode/i.test(c),
    scene(el, ok) {
  // template + cloneNode = duas abelhas (original + clone)
  const bee1 = beeInSVG(110, 95, {scale:0.72, animate:ok});
  const bee2 = ok ? beeInSVG(210, 95, {scale:0.72, animate:ok, glow:true, body:'#FFE566'}) : '';
  const arrow = ok ? '<line x1="138" y1="97" x2="182" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/><text x="160" y="90" text-anchor="middle" fill="#FFD700" font-size="8">clone</text>' : '';
  const f1 = flower(110,122,'#ff6b9d','#FFD700',14,0.8); const f2 = flower(210,122,'#a855f7','#FFD700',14,0.8);
  garden(el, ok, f1+f2+arrow+bee1+bee2, '<template> ✓', '#FFD700');
}
  },
  {
    id:'ha02', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Dialog nativo',
    instruction:'Use <code>&lt;dialog id="modal"&gt;</code> com um botão que chame <code>modal.showModal()</code>',
    hint:'<dialog id="modal"><p>Olá</p></dialog><button onclick="document.getElementById(\'modal\').showModal()">Abrir</button>',
    filename:'index.html', placeholder:'',
    validate: c => /<dialog[^>]*id=["']modal["'][^>]*>/i.test(c) && /showModal/i.test(c),
    scene(el, ok) {
  // dialog showModal = abelha aparece dentro de uma janela modal
  const modal = ok
    ? '<rect x="80" y="65" width="160" height="72" rx="8" fill="rgba(10,8,26,0.95)" stroke="#FFD700" stroke-width="2"/><text x="160" y="82" text-anchor="middle" fill="#FFD700" font-size="8.5" font-weight="bold">dialog</text><line x1="88" y1="86" x2="232" y2="86" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/>'
    : '';
  const bee = beeInSVG(160, ok?108:80, {scale:0.72, animate:ok, glow:ok});
  const f = flower(160,126,'#34d399','#FFD700',10,0.7);
  garden(el, ok, modal+f+bee, '<dialog> ✓', '#FFD700');
}
  },
  {
    id:'ha03', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Web Component customizado',
    instruction:'Defina um Custom Element <code>&lt;minha-abelha&gt;</code> com <code>customElements.define</code> que exibe "🐝" no seu shadow DOM',
    hint:'class MinhaAbelha extends HTMLElement { constructor(){super(); this.attachShadow({mode:"open"}).innerHTML="🐝"; } } customElements.define("minha-abelha", MinhaAbelha);',
    filename:'index.html', placeholder:'',
    validate: c => /customElements\.define\s*\(\s*["']minha-abelha["']/i.test(c) && /attachShadow/i.test(c),
    scene(el, ok) {
  // customElements = abelha com "tag customizada" abaixo
  const tag = ok
    ? '<rect x="90" y="128" width="140" height="16" rx="8" fill="rgba(92,61,122,0.5)" stroke="#a855f7" stroke-width="1"/><text x="160" y="139" text-anchor="middle" fill="#a855f7" font-size="7.5">&lt;minha-abelha&gt;</text>'
    : '';
  const bee = beeInSVG(160, ok?110:80, {animate:ok, glow:ok, scale:ok?0.9:0.72});
  const f1=flower(80,120,'#ff6b9d','#FFD700',14,0.75); const f2=flower(240,120,'#34d399','#FFD700',14,0.75);
  garden(el, ok, f1+f2+tag+bee, 'customElements ✓', '#a855f7');
}
  },
  {
    id:'ha04', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Slot em Shadow DOM',
    instruction:'Crie um Web Component com <code>&lt;slot&gt;</code> para projetar conteúdo externo',
    hint:'class Card extends HTMLElement { constructor(){super(); this.attachShadow({mode:"open"}).innerHTML="<slot></slot>"; } } customElements.define("meu-card", Card);',
    filename:'index.html', placeholder:'',
    validate: c => /<slot[\s>\/]/i.test(c) && /customElements\.define/i.test(c),
    scene(el, ok) {
  // slot = abelha projetada de fora para dentro do shadow DOM
  const shadow = ok
    ? '<rect x="80" y="72" width="160" height="60" rx="6" fill="rgba(20,15,40,0.9)" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="7 3"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="7.5" opacity="0.7">Shadow DOM</text><rect x="130" y="92" width="60" height="16" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2"/><text x="160" y="103" text-anchor="middle" fill="#FFD700" font-size="7">&lt;slot&gt;</text>'
    : '';
  const bee = beeInSVG(160, ok?103:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, shadow+bee, 'slot ✓', '#FFD700');
}
  },
  {
    id:'ha05', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Lazy loading de imagem',
    instruction:'Adicione <code>loading="lazy"</code> e <code>decoding="async"</code> a um <code>&lt;img&gt;</code>',
    hint:'<img src="foto.jpg" alt="foto" loading="lazy" decoding="async">',
    filename:'index.html', placeholder:'',
    validate: c => /<img[^>]*loading=["']lazy["'][^>]*decoding=["']async["'][^>]*>/i.test(c) || /<img[^>]*decoding=["']async["'][^>]*loading=["']lazy["'][^>]*>/i.test(c),
    scene(el, ok) {
  // lazy loading = abelha "carrega" de fade in
  const opacity = ok ? '1' : '0.2';
  const bee = beeInSVG(160, ok?100:100, {animate:ok, glow:ok});
  const loadBar = ok
    ? '<rect x="90" y="125" width="140" height="6" rx="3" fill="#333"/><rect x="90" y="125" width="140" height="6" rx="3" fill="#FFD700"/><text x="160" y="137" text-anchor="middle" fill="#FFD700" font-size="7">loading=lazy ✓</text>'
    : '<rect x="90" y="125" width="140" height="6" rx="3" fill="#1a1a2a" stroke="#333" stroke-width="0.5"/><rect x="90" y="125" width="28" height="6" rx="3" fill="#333"/>';
  const f1=flower(80,118,'#ff6b9d','#FFD700',16,0.8); const f2=flower(240,118,'#a855f7','#FFD700',16,0.8);
  garden(el, ok, f1+f2+loadBar+bee, 'lazy ✓', '#FFD700');
}
  },
  {
    id:'ha06', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Picture com sources responsivos',
    instruction:'Use <code>&lt;picture&gt;</code> com dois <code>&lt;source media="..."&gt;</code> e um <code>&lt;img&gt;</code> fallback',
    hint:'<picture><source media="(min-width:800px)" srcset="large.jpg"><source media="(min-width:400px)" srcset="medium.jpg"><img src="small.jpg" alt="foto"></picture>',
    filename:'index.html', placeholder:'',
    validate: c => /<picture[\s>]/i.test(c) && (c.match(/<source/gi)||[]).length >= 2 && /<img[\s>]/i.test(c),
    scene(el, ok) {
  // picture responsive = 3 telas diferentes, abelha na maior
  const screens_svg = ok
    ? '<rect x="20" y="90" width="36" height="50" rx="4" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="1"/><rect x="70" y="80" width="56" height="58" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.2"/><rect x="140" y="68" width="160" height="70" rx="5" fill="rgba(255,215,0,0.14)" stroke="#FFD700" stroke-width="1.8"/>'
    : '<rect x="140" y="80" width="160" height="58" rx="5" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(ok?220:160, ok?100:80, {animate:ok, glow:ok, scale:ok?0.85:0.72});
  garden(el, ok, screens_svg+bee, '<picture> ✓', '#FFD700');
}
  },
  {
    id:'ha07', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Role e aria-live',
    instruction:'Adicione <code>role="alert"</code> e <code>aria-live="assertive"</code> a um <code>&lt;div&gt;</code> de notificação',
    hint:'<div role="alert" aria-live="assertive">Erro ao salvar!</div>',
    filename:'index.html', placeholder:'',
    validate: c => /role=["']alert["']/i.test(c) && /aria-live=["']assertive["']/i.test(c),
    scene(el, ok) {
  // role=alert + aria-live = abelha com ícone de alerta
  const alert = ok
    ? '<rect x="70" y="68" width="180" height="28" rx="6" fill="rgba(239,68,68,0.15)" stroke="#ef4444" stroke-width="1.5"/><text x="160" y="85" text-anchor="middle" fill="#ef4444" font-size="8.5" font-weight="bold">⚠ role=alert aria-live</text>'
    : '';
  const bee = beeInSVG(160, ok?112:80, {animate:ok, glow:ok});
  const f = flower(160,122,'#ef4444','#FFD700',12,0.75);
  garden(el, ok, alert+f+bee, 'aria-live ✓', '#ef4444');
}
  },
  {
    id:'ha08', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Tabindex e foco',
    instruction:'Torne um <code>&lt;div&gt;</code> focalizável com <code>tabindex="0"</code> e adicione <code>role="button"</code>',
    hint:'<div tabindex="0" role="button">Clique</div>',
    filename:'index.html', placeholder:'',
    validate: c => /tabindex=["']0["']/i.test(c) && /role=["']button["']/i.test(c),
    scene(el, ok) {
  // tabindex = abelha com anel de foco ao redor
  const ring = ok
    ? '<circle cx="160" cy="97" r="30" fill="none" stroke="#FFD700" stroke-width="2.5" stroke-dasharray="6 3"><animateTransform attributeName="transform" type="rotate" from="0 160 97" to="360 160 97" dur="4s" repeatCount="indefinite"/></circle><text x="160" y="66" text-anchor="middle" fill="#FFD700" font-size="7.5">tabindex="0"</text>'
    : '<circle cx="160" cy="97" r="30" fill="none" stroke="#333" stroke-width="1" opacity="0.3"/>';
  const bee = beeInSVG(160, 97, {animate:ok, glow:ok});
  const f = flower(160,125,'#34d399','#FFD700',12,0.75);
  garden(el, ok, f+ring+bee, 'tabindex ✓', '#FFD700');
}
  },
  {
    id:'ha09', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Open Graph meta tags',
    instruction:'Adicione <code>og:title</code> e <code>og:description</code> nas meta tags do head',
    hint:'<meta property="og:title" content="Meu Site"><meta property="og:description" content="Descrição">',
    filename:'index.html', placeholder:'',
    validate: c => /property=["']og:title["']/i.test(c) && /property=["']og:description["']/i.test(c),
    scene(el, ok) {
  // og:title + og:description = abelha com cartão de compartilhamento
  const card = ok
    ? '<rect x="68" y="68" width="184" height="62" rx="7" fill="rgba(20,15,40,0.9)" stroke="#FFD700" stroke-width="1.5"/><rect x="68" y="68" width="184" height="22" rx="7" fill="rgba(92,61,122,0.5)"/><text x="160" y="82" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">og:title</text><text x="160" y="100" text-anchor="middle" fill="#aaa" font-size="7.5">og:description</text><text x="160" y="116" text-anchor="middle" fill="#888" font-size="7">meusite.com</text>'
    : '';
  const bee = beeInSVG(ok?280:160, ok?97:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, card+bee, 'OG meta ✓', '#FFD700');
}
  },
  {
    id:'ha10', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Canonical link',
    instruction:'Adicione um <code>&lt;link rel="canonical" href="https://meusite.com"&gt;</code>',
    hint:'<link rel="canonical" href="https://meusite.com">',
    filename:'index.html', placeholder:'',
    validate: c => /<link[^>]*rel=["']canonical["'][^>]*>/i.test(c),
    scene(el, ok) {
  // canonical = abelha com seta "canônica" apontando para si
  const canon = ok
    ? '<path d="M 60 100 C 60 65 260 65 260 100" fill="none" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="6 3"/><polygon points="256,96 264,100 256,104" fill="#FFD700"/><text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="7.5">canonical</text>'
    : '';
  const bee = beeInSVG(160, 100, {animate:ok, glow:ok});
  const f = flower(160,122,'#a855f7','#FFD700',15,0.8);
  garden(el, ok, f+canon+bee, 'canonical ✓', '#FFD700');
}
  },
  {
    id:'ha11', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Drag and Drop HTML5',
    instruction:'Torne um <code>&lt;div&gt;</code> arrastável com <code>draggable="true"</code> e adicione um handler <code>ondragstart</code>',
    hint:'<div draggable="true" ondragstart="event.dataTransfer.setData(\'text\',\'dado\')">Arraste</div>',
    filename:'index.html', placeholder:'',
    validate: c => /draggable=["']true["']/i.test(c) && /ondragstart|dragstart/i.test(c),
    scene(el, ok) {
  // draggable = abelha arrastando uma florzinha
  const bee = beeInSVG(ok?200:130, ok?96:96, {animate:false, glow:ok});
  const dragFlower = ok
    ? flower(220, 118,'#ff6b9d','#FFD700',15,0.8)
    : flower(200, 118,'#552233','#3a2a00',15,0.8);
  const trail = ok ? '<line x1="130" y1="100" x2="200" y2="100" stroke="#FFD700" stroke-width="1" stroke-dasharray="4 3" opacity="0.6"/>' : '';
  garden(el, ok, trail+dragFlower+bee, 'draggable ✓', '#FFD700');
}
  },
  {
    id:'ha12', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Preload de recurso',
    instruction:'Use <code>&lt;link rel="preload" href="fonte.woff2" as="font" crossorigin&gt;</code>',
    hint:'<link rel="preload" href="fonte.woff2" as="font" crossorigin>',
    filename:'index.html', placeholder:'',
    validate: c => /<link[^>]*rel=["']preload["'][^>]*as=["']font["'][^>]*>/i.test(c),
    scene(el, ok) {
  // preload = abelha com barra de pré-carregamento
  const bar = ok
    ? '<rect x="60" y="112" width="200" height="10" rx="5" fill="#1a1a2a" stroke="#333"/><rect x="60" y="112" width="200" height="10" rx="5" fill="url(#gGlow)"><animate attributeName="width" from="0" to="200" dur="1.5s" fill="freeze"/></rect><text x="160" y="137" text-anchor="middle" fill="#FFD700" font-size="7.5">preload font ✓</text>'
    : '<rect x="60" y="112" width="200" height="10" rx="5" fill="#1a1a2a" stroke="#333"/><rect x="60" y="112" width="30" height="10" rx="5" fill="#222"/>';
  const bee = beeInSVG(ok?260:160, ok?96:80, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, bar+bee, 'preload ✓', '#FFD700');
}
  },
  {
    id:'ha13', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Content Security Policy',
    instruction:'Adicione uma meta tag <code>http-equiv="Content-Security-Policy"</code> com <code>default-src \'self\'</code>',
    hint:"<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'\">",
    filename:'index.html', placeholder:'',
    validate: c => /http-equiv=["']Content-Security-Policy["']/i.test(c) && /default-src/i.test(c),
    scene(el, ok) {
  // CSP = abelha atrás de um escudo de segurança
  const shield = ok
    ? '<path d="M 160 55 L 200 70 L 200 100 C 200 125 160 138 160 138 C 160 138 120 125 120 100 L 120 70 Z" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="2"/><text x="160" y="98" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">CSP</text>'
    : '<path d="M 160 62 L 200 76 L 200 105 C 200 128 160 140 160 140 C 160 140 120 128 120 105 L 120 76 Z" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1.5"/>';
  const bee = beeInSVG(160, ok?92:88, {scale:0.65, animate:ok});
  const f = flower(160,125,'#34d399','#FFD700',10,0.7);
  garden(el, ok, f+shield+bee, 'CSP ✓', '#FFD700');
}
  },
  {
    id:'ha14', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Microdata schema.org',
    instruction:'Marque um artigo com <code>itemscope</code>, <code>itemtype="https://schema.org/Article"</code> e um <code>itemprop="name"</code>',
    hint:'<article itemscope itemtype="https://schema.org/Article"><h1 itemprop="name">Título</h1></article>',
    filename:'index.html', placeholder:'',
    validate: c => /itemscope/i.test(c) && /itemtype=["']https:\/\/schema\.org\/Article["']/i.test(c) && /itemprop=["']name["']/i.test(c),
    scene(el, ok) {
  // microdata schema = abelha com "ficha" de dados estruturados
  const card = ok
    ? '<rect x="72" y="66" width="176" height="68" rx="6" fill="rgba(20,15,40,0.9)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="80" text-anchor="middle" fill="#FFD700" font-size="7.5" font-weight="bold">schema.org/Article</text><line x1="82" y1="84" x2="238" y2="84" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/><text x="160" y="96" text-anchor="middle" fill="#888" font-size="7">itemprop="name"</text><text x="160" y="108" text-anchor="middle" fill="#888" font-size="7">itemprop="datePublished"</text>'
    : '';
  const bee = beeInSVG(ok?268:160, ok?99:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, card+bee, 'microdata ✓', '#FFD700');
}
  },
  {
    id:'ha15', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Intersection Observer via data-src',
    instruction:'Coloque <code>data-src="img.jpg"</code> em uma imagem e use <code>IntersectionObserver</code> para carregar ao entrar na tela',
    hint:'<img data-src="img.jpg" alt="lazy"><script>new IntersectionObserver(e=>{e.forEach(i=>{if(i.isIntersecting){i.target.src=i.target.dataset.src;}})}).observe(document.querySelector("img"));</script>',
    filename:'index.html', placeholder:'',
    validate: c => /data-src=/i.test(c) && /IntersectionObserver/i.test(c),
    scene(el, ok) {
  // IntersectionObserver = abelha aparece ao "entrar na tela"
  const viewport = '<rect x="30" y="60" width="260" height="88" rx="6" fill="none" stroke="#444" stroke-width="1" stroke-dasharray="5 3"/><text x="50" y="73" fill="#555" font-size="7">viewport</text>';
  const bee = beeInSVG(160, ok?100:140, {animate:ok, glow:ok});
  const f = flower(160,122,'#34d399','#FFD700',14,0.8);
  garden(el, ok, viewport+f+bee, 'IntersectionObserver ✓', '#34d399');
}
  },
  {
    id:'ha16', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Download forçado',
    instruction:'Crie um link com o atributo <code>download="relatorio.pdf"</code>',
    hint:'<a href="/files/relatorio.pdf" download="relatorio.pdf">Baixar relatório</a>',
    filename:'index.html', placeholder:'',
    validate: c => /download=["']relatorio\.pdf["']/i.test(c),
    scene(el, ok) {
  // download attribute = abelha carregando uma folha (arquivo)
  const doc = ok
    ? '<rect x="196" y="74" width="64" height="48" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.5"/><polyline points="228,86 228,100 222,100 228,110 234,100 228,100" fill="none" stroke="#FFD700" stroke-width="1.5" stroke-linejoin="round"/><text x="228" y="126" text-anchor="middle" fill="#FFD700" font-size="7">download</text>'
    : '<rect x="196" y="90" width="64" height="30" rx="4" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const wire = ok ? '<line x1="148" y1="96" x2="196" y2="96" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/>' : '';
  const bee = beeInSVG(ok?118:160, ok?96:80, {animate:ok, glow:ok});
  garden(el, ok, doc+wire+bee, 'download ✓', '#FFD700');
}
  },
  {
    id:'ha17', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Manifest PWA',
    instruction:'Adicione <code>&lt;link rel="manifest" href="/manifest.json"&gt;</code> e um <code>&lt;meta name="theme-color" content="#FFD700"&gt;</code>',
    hint:'<link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#FFD700">',
    filename:'index.html', placeholder:'',
    validate: c => /<link[^>]*rel=["']manifest["'][^>]*>/i.test(c) && /theme-color/i.test(c),
    scene(el, ok) {
  // PWA manifest + theme-color = abelha instalada no celular
  const phone = ok
    ? '<rect x="124" y="62" width="72" height="88" rx="10" fill="rgba(20,15,40,0.9)" stroke="#FFD700" stroke-width="2"/><rect x="130" y="72" width="60" height="44" rx="4" fill="rgba(255,215,0,0.08)"/><circle cx="160" cy="130" r="6" fill="none" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="7">manifest.json</text>'
    : '<rect x="130" y="80" width="60" height="60" rx="8" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?104:100, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, phone+bee, 'PWA ✓', '#FFD700');
}
  },
  {
    id:'ha18', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Popover API',
    instruction:'Use o atributo <code>popover</code> em uma <code>&lt;div&gt;</code> e <code>popovertarget</code> no botão que a abre',
    hint:'<button popovertarget="pop">Abrir</button><div id="pop" popover>Conteúdo</div>',
    filename:'index.html', placeholder:'',
    validate: c => /\bpopover\b/i.test(c) && /popovertarget/i.test(c),
    scene(el, ok) {
  // popover API = abelha dentro de uma bolha popover
  const pop = ok
    ? '<rect x="80" y="64" width="160" height="56" rx="8" fill="rgba(10,8,26,0.95)" stroke="#FFD700" stroke-width="1.8"/><polygon points="145,120 155,120 150,130" fill="rgba(10,8,26,0.95)" stroke="#FFD700" stroke-width="1.2"/><text x="160" y="80" text-anchor="middle" fill="#FFD700" font-size="8.5">popover</text><line x1="90" y1="85" x2="230" y2="85" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/>'
    : '';
  const bee = beeInSVG(160, ok?100:80, {scale:0.72, animate:ok, glow:ok});
  const f = flower(160,128,'#a855f7','#FFD700',10,0.7);
  garden(el, ok, pop+f+bee, 'popover API ✓', '#FFD700');
}
  },
  {
    id:'ha19', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Iframe com sandbox',
    instruction:'Incorpore um <code>&lt;iframe src="page.html" sandbox="allow-scripts"&gt;</code>',
    hint:'<iframe src="page.html" sandbox="allow-scripts"></iframe>',
    filename:'index.html', placeholder:'',
    validate: c => /<iframe[^>]*sandbox=["']allow-scripts["'][^>]*>/i.test(c),
    scene(el, ok) {
  // iframe + sandbox = abelha isolada dentro de um frame
  const frame = ok
    ? '<rect x="64" y="66" width="192" height="76" rx="6" fill="rgba(10,8,26,0.9)" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="7 3"/><text x="75" y="80" fill="#ef4444" font-size="7">sandbox</text><text x="75" y="91" fill="#555" font-size="6.5">allow-scripts</text>'
    : '<rect x="64" y="80" width="192" height="60" rx="6" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1" stroke-dasharray="5 3"/>';
  const bee = beeInSVG(160, ok?105:95, {animate:ok, glow:ok});
  const f = flower(160,125,'#ff6b9d','#FFD700',10,0.7);
  garden(el, ok, frame+f+bee, 'sandbox ✓', '#ef4444');
}
  },
  {
    id:'ha20', trail:'html', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Input pattern e title',
    instruction:'Crie um input com <code>pattern="[A-Za-z]{3,}"</code> e <code>title="Mínimo 3 letras"</code>',
    hint:'<input type="text" pattern="[A-Za-z]{3,}" title="Mínimo 3 letras" required>',
    filename:'index.html', placeholder:'',
    validate: c => /pattern=["']\[A-Za-z\]\{3,\}["']/i.test(c) && /title=["']Mínimo 3 letras["']/i.test(c),
    scene(el, ok) {
  // pattern = abelha sendo "filtrada" por um padrão
  const pat = ok
    ? '<rect x="72" y="108" width="176" height="24" rx="6" fill="rgba(92,61,122,0.4)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="123" text-anchor="middle" fill="#FFD700" font-size="8">[A-Za-z]{3,}</text>'
    : '<rect x="72" y="108" width="176" height="24" rx="6" fill="rgba(255,255,255,0.03)" stroke="#444" stroke-width="1"/><text x="160" y="123" text-anchor="middle" fill="#444" font-size="8">pattern="..."</text>';
  const bee = beeInSVG(160, ok?90:80, {animate:ok, glow:ok});
  garden(el, ok, pat+bee, 'pattern ✓', '#FFD700');
}
  },
  /* ========== CSS — INICIANTE (20 níveis) ========== */
  {
    id:'ci01', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Cor de texto',
    instruction:'Defina a cor do texto de um elemento <code>p</code> para <code>red</code>',
    hint:'p { color: red; }',
    filename:'style.css', placeholder:'',
    validate: c => /p\s*\{[^}]*color\s*:\s*red[^}]*\}/i.test(c),
    scene(el, ok) {
  // color:red = listras da abelha ficam vermelhas
  const stripe = ok ? '#e53e3e' : '#1a1a1a';
  const bee = beeInSVG(160, 95, {stripe, animate:ok, glow:ok});
  const f1=flower(80,120,'#ff6b9d','#FFD700',18,0.85); const f2=flower(240,120,'#a855f7','#FFD700',18,0.85);
  garden(el, ok, f1+f2+bee, 'color red ✓', '#e53e3e');
}
  },
  {
    id:'ci02', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Cor de fundo',
    instruction:'Defina o <code>background-color</code> do <code>body</code> para <code>#1A1A1A</code>',
    hint:'body { background-color: #1A1A1A; }',
    filename:'style.css', placeholder:'',
    validate: c => /body\s*\{[^}]*background-color\s*:\s*#1A1A1A[^}]*\}/i.test(c),
    scene(el, ok) {
  // background-color:#1A1A1A = fundo já é escuro, abelha brilha mais
  const bee = beeInSVG(160, 95, {animate:ok, glow:ok});
  const f = flower(160,120,'#34d399','#FFD700',18,0.85);
  const extra = ok ? '<rect x="0" y="0" width="320" height="148" fill="#1A1A1A" opacity="0.3"/><text x="160" y="50" text-anchor="middle" fill="#FFD700" font-size="8" opacity="0.7">background-color: #1A1A1A</text>' : '';
  garden(el, ok, extra+f+bee, 'background ✓', '#FFD700');
}
  },
  {
    id:'ci03', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Tamanho de fonte',
    instruction:'Defina <code>font-size: 24px</code> para o seletor <code>h1</code>',
    hint:'h1 { font-size: 24px; }',
    filename:'style.css', placeholder:'',
    validate: c => /h1\s*\{[^}]*font-size\s*:\s*24px[^}]*\}/i.test(c),
    scene(el, ok) {
  // font-size:24px = abelha fica maior ao acertar
  const scale = ok ? 1.05 : 0.72;
  const bee = beeInSVG(160, ok?100:85, {scale, animate:ok, glow:ok});
  const label = ok ? '<text x="160" y="55" text-anchor="middle" fill="#FFD700" font-size="24" font-weight="bold" opacity="0.18">Aa</text>' : '<text x="160" y="62" text-anchor="middle" fill="#555" font-size="12" opacity="0.4">Aa</text>';
  const f = flower(160,122,'#fbbf24','#FFD700',15,0.8);
  garden(el, ok, label+f+bee, 'font-size 24px ✓', '#FFD700');
}
  },
  {
    id:'ci04', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Margem',
    instruction:'Defina <code>margin: 20px</code> para o seletor <code>.card</code>',
    hint:'.card { margin: 20px; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.card\s*\{[^}]*margin\s*:\s*20px[^}]*\}/i.test(c),
    scene(el, ok) {
  // margin:20px = duas abelhas com espaço entre elas
  const bee1 = beeInSVG(ok?90:120, 95, {scale:0.72, animate:ok});
  const bee2 = beeInSVG(ok?230:200, 95, {scale:0.72, animate:ok, glow:ok});
  const gap = ok ? '<line x1="126" y1="97" x2="194" y2="97" stroke="#FFD700" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/><text x="160" y="88" text-anchor="middle" fill="#FFD700" font-size="7.5">margin: 20px</text>' : '';
  const f1=flower(90,122,'#ff6b9d','#FFD700',14,0.8); const f2=flower(230,122,'#a855f7','#FFD700',14,0.8);
  garden(el, ok, f1+f2+gap+bee1+bee2, 'margin ✓', '#FFD700');
}
  },
  {
    id:'ci05', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Padding',
    instruction:'Defina <code>padding: 16px 32px</code> para o seletor <code>.btn</code>',
    hint:'.btn { padding: 16px 32px; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.btn\s*\{[^}]*padding\s*:\s*16px\s+32px[^}]*\}/i.test(c),
    scene(el, ok) {
  // padding:16px 32px = abelha dentro de uma caixa espaçosa
  const box = ok
    ? '<rect x="74" y="72" width="172" height="68" rx="6" fill="rgba(255,215,0,0.06)" stroke="#FFD700" stroke-width="1.5"/><line x1="74" y1="88" x2="74" y2="88" stroke="none"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="7" opacity="0.6">↕ 16px</text><text x="110" y="110" text-anchor="middle" fill="#FFD700" font-size="7" opacity="0.6">32px ↔</text>'
    : '<rect x="120" y="82" width="80" height="50" rx="4" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?106:107, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, box+bee, 'padding ✓', '#FFD700');
}
  },
  {
    id:'ci06', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Borda',
    instruction:'Defina <code>border: 2px solid #FFD700</code> para o seletor <code>.box</code>',
    hint:'.box { border: 2px solid #FFD700; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.box\s*\{[^}]*border\s*:\s*2px\s+solid\s+#FFD700[^}]*\}/i.test(c),
    scene(el, ok) {
  // border:2px solid #FFD700 = abelha dentro de uma borda dourada
  const border = ok
    ? '<rect x="90" y="68" width="140" height="80" rx="8" fill="none" stroke="#FFD700" stroke-width="2.5"/>'
    : '<rect x="90" y="68" width="140" height="80" rx="8" fill="none" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?104:104, {animate:ok, glow:ok});
  const f = flower(160,128,'#ff6b9d','#FFD700',10,0.7);
  garden(el, ok, border+f+bee, 'border ✓', '#FFD700');
}
  },
  {
    id:'ci07', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Borda arredondada',
    instruction:'Defina <code>border-radius: 8px</code> para o seletor <code>.card</code>',
    hint:'.card { border-radius: 8px; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.card\s*\{[^}]*border-radius\s*:\s*8px[^}]*\}/i.test(c),
    scene(el, ok) {
  // border-radius:8px = caixa da abelha fica arredondada
  const radius = ok ? 8 : 0;
  const box = `<rect x="90" y="72" width="140" height="76" rx="${radius}" fill="rgba(255,215,0,0.06)" stroke="${ok?'#FFD700':'#333'}" stroke-width="${ok?2:1}"/>`;
  const bee = beeInSVG(160, ok?106:106, {animate:ok, glow:ok});
  const f = flower(160,128,'#34d399','#FFD700',10,0.7);
  garden(el, ok, box+f+bee, 'border-radius ✓', '#FFD700');
}
  },
  {
    id:'ci08', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Largura e altura',
    instruction:'Defina <code>width: 200px</code> e <code>height: 100px</code> para o seletor <code>.caixa</code>',
    hint:'.caixa { width: 200px; height: 100px; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.caixa\s*\{[^}]*width\s*:\s*200px[^}]*\}/i.test(c) && /\.caixa\s*\{[^}]*height\s*:\s*100px[^}]*\}/i.test(c),
    scene(el, ok) {
  // width:200px height:100px = caixa com proporções exatas
  const box = ok
    ? '<rect x="60" y="80" width="200" height="100" rx="4" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="74" text-anchor="middle" fill="#FFD700" font-size="7.5">200px</text><text x="50" y="132" text-anchor="middle" fill="#FFD700" font-size="7.5">100px</text>'
    : '<rect x="100" y="90" width="120" height="50" rx="4" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?127:113, {animate:ok, glow:ok});
  garden(el, ok, box+bee, 'width+height ✓', '#FFD700');
}
  },
  {
    id:'ci09', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Peso da fonte',
    instruction:'Defina <code>font-weight: bold</code> para o seletor <code>strong</code>',
    hint:'strong { font-weight: bold; }',
    filename:'style.css', placeholder:'',
    validate: c => /strong\s*\{[^}]*font-weight\s*:\s*bold[^}]*\}/i.test(c),
    scene(el, ok) {
  // font-weight:bold = abelha fica com listras mais largas/visíveis
  const stripeH = ok ? 4 : 3;
  const stripeOp = ok ? '1' : '0.5';
  const sc = ok ? 0.88 : 0.72;
  const bee = beeInSVG(160, 97, {scale:sc, animate:ok, glow:ok});
  const f = flower(160,120,'#fbbf24','#FFD700',16,0.8);
  garden(el, ok, f+bee, ok?'font-weight bold ✓':'font-weight', '#FFD700');
}
  },
  {
    id:'ci10', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Alinhamento de texto',
    instruction:'Defina <code>text-align: center</code> para o seletor <code>.titulo</code>',
    hint:'.titulo { text-align: center; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.titulo\s*\{[^}]*text-align\s*:\s*center[^}]*\}/i.test(c),
    scene(el, ok) {
  // text-align:center = abelha centralizada horizontalmente
  const bee = beeInSVG(ok?160:80, 97, {animate:ok, glow:ok});
  const guide = ok ? '<line x1="160" y1="60" x2="160" y2="148" stroke="#FFD700" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.35"/>' : '';
  const f = flower(160,122,'#a855f7','#FFD700',16,0.8);
  garden(el, ok, guide+f+bee, 'text-align center ✓', '#FFD700');
}
  },
  {
    id:'ci11', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Display block',
    instruction:'Defina <code>display: block</code> para o seletor <code>.menu-item</code>',
    hint:'.menu-item { display: block; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.menu-item\s*\{[^}]*display\s*:\s*block[^}]*\}/i.test(c),
    scene(el, ok) {
  // display:block = abelha ocupa largura inteira (bloco)
  const block = ok
    ? '<rect x="20" y="82" width="280" height="36" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.2"/>'
    : '<rect x="100" y="88" width="120" height="28" rx="4" fill="rgba(255,255,255,0.04)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(ok?120:160, ok?100:102, {animate:ok, glow:ok});
  const f = flower(ok?250:160, ok?118:120,'#34d399','#FFD700',14,0.8);
  garden(el, ok, block+f+bee, 'display block ✓', '#FFD700');
}
  },
  {
    id:'ci12', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Cor com variável CSS',
    instruction:'Defina <code>--cor-principal: #FFD700</code> no <code>:root</code> e use em <code>h1 { color: var(--cor-principal); }</code>',
    hint:':root { --cor-principal: #FFD700; } h1 { color: var(--cor-principal); }',
    filename:'style.css', placeholder:'',
    validate: c => /:root\s*\{[^}]*--cor-principal\s*:\s*#FFD700[^}]*\}/i.test(c) && /var\s*\(\s*--cor-principal\s*\)/i.test(c),
    scene(el, ok) {
  // CSS var = abelha com destaque na cor da variável
  const stripe = ok ? 'var(--ci, #FFD700)' : '#1a1a1a';
  const bee = beeInSVG(160, 95, {stripe: ok?'#FFD700':'#1a1a1a', body: ok?'#FFD700':'#FFD700', animate:ok, glow:ok});
  const tag = ok
    ? '<rect x="90" y="58" width="140" height="16" rx="8" fill="rgba(92,61,122,0.6)" stroke="#a855f7" stroke-width="1"/><text x="160" y="69" text-anchor="middle" fill="#FFD700" font-size="7.5">--cor-principal: #FFD700</text>'
    : '';
  const f = flower(160,122,'#FFD700','#ff9c00',16,0.8);
  garden(el, ok, tag+f+bee, 'var() ✓', '#a855f7');
}
  },
  {
    id:'ci13', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Opacidade',
    instruction:'Defina <code>opacity: 0.5</code> para o seletor <code>.fantasma</code>',
    hint:'.fantasma { opacity: 0.5; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.fantasma\s*\{[^}]*opacity\s*:\s*0\.5[^}]*\}/i.test(c),
    scene(el, ok) {
  // opacity:0.5 = abelha fica semitransparente
  const op = ok ? '0.5' : '1';
  const bee = beeInSVG(160, 95, {animate:ok});
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  const flowers = flower(80,120,'#ff6b9d','#FFD700',18,0.85) + flower(240,120,'#a855f7','#FFD700',18,0.85);
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient></defs>
    ${gardenBg(ok)}${flowers}
    <g opacity="${op}">${bee}</g>
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'opacity 0.5 ✓':'✎ aguardando código...'}</span></div>`;
  return; // early return — already set
}
  },
  {
    id:'ci14', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Cursor pointer',
    instruction:'Defina <code>cursor: pointer</code> para o seletor <code>button</code>',
    hint:'button { cursor: pointer; }',
    filename:'style.css', placeholder:'',
    validate: c => /button\s*\{[^}]*cursor\s*:\s*pointer[^}]*\}/i.test(c),
    scene(el, ok) {
  // cursor:pointer = abelha com ícone de mãozinha ao lado
  const hand = ok ? '<text x="200" y="100" font-size="22" opacity="0.9">👆</text>' : '<text x="200" y="100" font-size="22" opacity="0.2">↖</text>';
  const bee = beeInSVG(140, 97, {animate:ok, glow:ok});
  const f = flower(140,122,'#fbbf24','#FFD700',16,0.8);
  garden(el, ok, f+bee+hand, 'cursor pointer ✓', '#FFD700');
}
  },
  {
    id:'ci15', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'List style none',
    instruction:'Remova os marcadores de uma lista com <code>list-style: none</code> no seletor <code>ul</code>',
    hint:'ul { list-style: none; }',
    filename:'style.css', placeholder:'',
    validate: c => /ul\s*\{[^}]*list-style\s*:\s*none[^}]*\}/i.test(c),
    scene(el, ok) {
  // list-style:none = três flores sem marcadores (bullets sumidos)
  const bullet1 = ok ? '' : '<circle cx="42" cy="88" r="3" fill="#888"/>';
  const bullet2 = ok ? '' : '<circle cx="42" cy="108" r="3" fill="#888"/>';
  const bullet3 = ok ? '' : '<circle cx="42" cy="128" r="3" fill="#888"/>';
  const f1=flower(100, 88,'#ff6b9d','#FFD700',0,0.8); const f2=flower(160,108,'#a855f7','#FFD700',0,0.8); const f3=flower(220,128,'#34d399','#FFD700',0,0.8);
  const bee = beeInSVG(ok?200:160, ok?74:72, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, bullet1+bullet2+bullet3+f1+f2+f3+bee, 'list-style none ✓', '#FFD700');
}
  },
  {
    id:'ci16', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Pseudo-classe hover',
    instruction:'Mude a cor de um botão para <code>#FFD700</code> ao passar o mouse: <code>button:hover</code>',
    hint:'button:hover { background-color: #FFD700; }',
    filename:'style.css', placeholder:'',
    validate: c => /button\s*:\s*hover\s*\{[^}]*#FFD700[^}]*\}/i.test(c),
    scene(el, ok) {
  // button:hover = cor do botão muda para #FFD700
  const btn = ok
    ? '<rect x="100" y="110" width="120" height="28" rx="14" fill="#FFD700" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="127" text-anchor="middle" fill="#111" font-size="9" font-weight="bold">:hover ✓</text>'
    : '<rect x="100" y="110" width="120" height="28" rx="14" fill="#2E2E2E" stroke="#444" stroke-width="1"/><text x="160" y="127" text-anchor="middle" fill="#888" font-size="9">hover me</text>';
  const bee = beeInSVG(160, ok?97:80, {animate:ok, glow:ok});
  garden(el, ok, btn+bee, ':hover ✓', '#FFD700');
}
  },
  {
    id:'ci17', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Transição suave',
    instruction:'Adicione <code>transition: all 0.3s ease</code> ao seletor <code>.btn</code>',
    hint:'.btn { transition: all 0.3s ease; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.btn\s*\{[^}]*transition\s*:\s*all\s+0\.3s\s+ease[^}]*\}/i.test(c),
    scene(el, ok) {
  // transition = abelha se move suavemente (animação fluída indicada)
  const bee = beeInSVG(ok?200:100, 97, {animate:false, glow:ok});
  const trail = ok ? '<line x1="100" y1="97" x2="200" y2="97" stroke="#FFD700" stroke-width="1.5" opacity="0.5"/><text x="150" y="86" text-anchor="middle" fill="#FFD700" font-size="7.5">transition: all 0.3s ease</text>' : '';
  const f = flower(220, 120,'#ff6b9d','#FFD700',14,0.85);
  garden(el, ok, f+trail+bee, 'transition ✓', '#FFD700');
}
  },
  {
    id:'ci18', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Box shadow',
    instruction:'Adicione <code>box-shadow: 0 4px 8px rgba(0,0,0,0.3)</code> ao seletor <code>.card</code>',
    hint:'.card { box-shadow: 0 4px 8px rgba(0,0,0,0.3); }',
    filename:'style.css', placeholder:'',
    validate: c => /\.card\s*\{[^}]*box-shadow\s*:/i.test(c),
    scene(el, ok) {
  // box-shadow = abelha com sombra
  const shadow = ok
    ? '<ellipse cx="163" cy="122" rx="20" ry="7" fill="rgba(0,0,0,0.5)"/>'
    : '';
  const bee = beeInSVG(160, ok?100:95, {animate:ok, glow:ok});
  const f = flower(160,125,'#a855f7','#FFD700',14,0.8);
  garden(el, ok, f+shadow+bee, 'box-shadow ✓', '#FFD700');
}
  },
  {
    id:'ci19', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Overflow hidden',
    instruction:'Defina <code>overflow: hidden</code> para o seletor <code>.container</code>',
    hint:'.container { overflow: hidden; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.container\s*\{[^}]*overflow\s*:\s*hidden[^}]*\}/i.test(c),
    scene(el, ok) {
  // overflow:hidden = abelha parcialmente cortada pelo container
  const clipBox = ok
    ? '<clipPath id="clip1"><rect x="70" y="70" width="180" height="80" rx="6"/></clipPath>'
    : '';
  const box = `<rect x="70" y="70" width="180" height="80" rx="6" fill="rgba(255,215,0,0.06)" stroke="${ok?'#FFD700':'#333'}" stroke-width="${ok?1.5:1}"/>`;
  const bee = beeInSVG(160, ok?148:100, {animate:false, glow:ok});
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient>${clipBox}</defs>
    ${gardenBg(ok)}${flower(160,140,'#34d399','#FFD700',10,0.7)}${box}
    ${ok ? `<g clip-path="url(#clip1)">${bee}</g>` : bee}
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'overflow hidden ✓':'✎ aguardando código...'}</span></div>`;
  return;
}
  },
  {
    id:'ci20', trail:'css', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Reset básico',
    instruction:'Crie um reset que zere <code>margin</code>, <code>padding</code> e defina <code>box-sizing: border-box</code> para todos os elementos usando o seletor universal <code>*</code>',
    hint:'* { margin: 0; padding: 0; box-sizing: border-box; }',
    filename:'style.css', placeholder:'',
    validate: c => /\*\s*\{[^}]*margin\s*:\s*0[^}]*\}/i.test(c) && /\*\s*\{[^}]*padding\s*:\s*0[^}]*\}/i.test(c) && /box-sizing\s*:\s*border-box/i.test(c),
    scene(el, ok) {
  // reset * = jardim "limpo", tudo zerado, abelha centralizada perfeitamente
  const grid = ok
    ? '<line x1="160" y1="60" x2="160" y2="145" stroke="#FFD700" stroke-width="0.7" opacity="0.3"/><line x1="30" y1="97" x2="290" y2="97" stroke="#FFD700" stroke-width="0.7" opacity="0.3"/>'
    : '';
  const bee = beeInSVG(ok?160:80, ok?97:90, {animate:ok, glow:ok});
  const f = flower(160,122,'#34d399','#FFD700',16,0.85);
  garden(el, ok, grid+f+bee, 'reset * ✓', '#FFD700');
}
  },
  /* ========== CSS — INTERMEDIÁRIO (20 níveis) ========== */
  {
    id:'cm01', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Flexbox linha',
    instruction:'Use <code>display: flex</code> e <code>justify-content: space-between</code> no seletor <code>.nav</code>',
    hint:'.nav { display: flex; justify-content: space-between; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.nav\s*\{[^}]*display\s*:\s*flex[^}]*\}/i.test(c) && /\.nav\s*\{[^}]*justify-content\s*:\s*space-between[^}]*\}/i.test(c),
    scene(el, ok) {
  // display:flex + justify-content:space-between = abelhas nas extremidades
  const bee1 = beeInSVG(ok?44:160, 95, {scale:0.72, animate:ok});
  const bee2 = beeInSVG(ok?276:160, 95, {scale:0.72, animate:ok, glow:ok});
  const f1 = flower(44,120,'#ff6b9d','#FFD700',14,0.8);
  const f2 = flower(276,120,'#a855f7','#FFD700',14,0.8);
  const label = ok ? '<text x="160" y="60" text-anchor="middle" fill="#FFD700" font-size="7.5">justify-content: space-between</text>' : '';
  garden(el, ok, f1+f2+label+bee1+bee2, 'space-between ✓', '#FFD700');
}
  },
  {
    id:'cm02', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Flexbox centralizar',
    instruction:'Centralize um elemento vertical e horizontalmente com flex: <code>align-items: center</code> e <code>justify-content: center</code>',
    hint:'.center { display: flex; align-items: center; justify-content: center; }',
    filename:'style.css', placeholder:'',
    validate: c => /align-items\s*:\s*center/i.test(c) && /justify-content\s*:\s*center/i.test(c) && /display\s*:\s*flex/i.test(c),
    scene(el, ok) {
  // align-items:center + justify-content:center = abelha perfeitamente centralizada
  const cross = ok
    ? '<line x1="160" y1="60" x2="160" y2="148" stroke="#FFD700" stroke-width="0.8" opacity="0.3" stroke-dasharray="4 3"/><line x1="30" y1="97" x2="290" y2="97" stroke="#FFD700" stroke-width="0.8" opacity="0.3" stroke-dasharray="4 3"/>'
    : '';
  const bee = beeInSVG(ok?160:80, ok?97:75, {animate:ok, glow:ok});
  const f = flower(160,122,'#34d399','#FFD700',16,0.85);
  garden(el, ok, cross+f+bee, 'flex center ✓', '#FFD700');
}
  },
  {
    id:'cm03', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Flex wrap',
    instruction:'Adicione <code>flex-wrap: wrap</code> e <code>gap: 16px</code> ao seletor <code>.grid</code>',
    hint:'.grid { display: flex; flex-wrap: wrap; gap: 16px; }',
    filename:'style.css', placeholder:'',
    validate: c => /flex-wrap\s*:\s*wrap/i.test(c) && /gap\s*:\s*16px/i.test(c),
    scene(el, ok) {
  // flex-wrap:wrap + gap:16px = múltiplas abelhas quebrando em linhas
  const positions = ok
    ? [[58,85],[140,85],[222,85],[58,115],[140,115],[222,115]]
    : [[58,90],[100,90],[142,90],[184,90],[226,90],[268,90]];
  const bees = positions.map(([x,y], i) => beeInSVG(x, y, {scale:0.5, animate: i===0&&ok})).join('');
  const label = ok ? '<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="7.5">flex-wrap: wrap</text>' : '';
  const f = flower(140,128,'#ff6b9d','#FFD700',10,0.7);
  garden(el, ok, label+f+bees, 'flex-wrap ✓', '#FFD700');
}
  },
  {
    id:'cm04', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Grid básico',
    instruction:'Defina <code>display: grid</code> e <code>grid-template-columns: repeat(3, 1fr)</code> no seletor <code>.galeria</code>',
    hint:'.galeria { display: grid; grid-template-columns: repeat(3, 1fr); }',
    filename:'style.css', placeholder:'',
    validate: c => /\.galeria\s*\{[^}]*display\s*:\s*grid[^}]*\}/i.test(c) && /grid-template-columns\s*:\s*repeat\(3,\s*1fr\)/i.test(c),
    scene(el, ok) {
  // display:grid repeat(3,1fr) = 3 flores em colunas iguais
  const gx = [66, 160, 254];
  const flowers = gx.map((x,i)=>flower(x,110,['#ff6b9d','#a855f7','#34d399'][i],'#FFD700',22,0.85)).join('');
  const grid = ok
    ? gx.map(x=>`<line x1="${x}" y1="68" x2="${x}" y2="148" stroke="#FFD700" stroke-width="0.5" opacity="0.25" stroke-dasharray="3 3"/>`).join('')
    + '<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="7.5">grid repeat(3, 1fr)</text>'
    : '';
  const bee = beeInSVG(ok?160:160, ok?82:80, {animate:ok, glow:ok, scale:0.72});
  garden(el, ok, grid+flowers+bee, 'grid ✓', '#FFD700');
}
  },
  {
    id:'cm05', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Grid gap',
    instruction:'Adicione <code>gap: 24px</code> a um elemento com <code>display: grid</code>',
    hint:'.layout { display: grid; gap: 24px; }',
    filename:'style.css', placeholder:'',
    validate: c => /display\s*:\s*grid/i.test(c) && /gap\s*:\s*24px/i.test(c),
    scene(el, ok) {
  // gap:24px = flores com espaço entre elas
  const f1=flower(80,  110,'#ff6b9d','#FFD700',18,0.85);
  const f2=flower(160, 110,'#a855f7','#FFD700',18,0.85);
  const f3=flower(240, 110,'#34d399','#FFD700',18,0.85);
  const gaps = ok
    ? '<line x1="104" y1="97" x2="136" y2="97" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/><line x1="184" y1="97" x2="216" y2="97" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/><text x="120" y="86" text-anchor="middle" fill="#FFD700" font-size="7">24px</text><text x="200" y="86" text-anchor="middle" fill="#FFD700" font-size="7">24px</text>'
    : '';
  const bee = beeInSVG(ok?160:160, ok?76:76, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, gaps+f1+f2+f3+bee, 'grid gap ✓', '#FFD700');
}
  },
  {
    id:'cm06', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Position relative e absolute',
    instruction:'Defina o pai com <code>position: relative</code> e o filho com <code>position: absolute; top: 0; right: 0</code>',
    hint:'.pai { position: relative; } .filho { position: absolute; top: 0; right: 0; }',
    filename:'style.css', placeholder:'',
    validate: c => /position\s*:\s*relative/i.test(c) && /position\s*:\s*absolute/i.test(c) && /top\s*:\s*0/i.test(c),
    scene(el, ok) {
  // position:relative + absolute = abelha fixada no canto do container
  const box = `<rect x="60" y="68" width="200" height="80" rx="6" fill="rgba(255,215,0,0.05)" stroke="${ok?'#FFD700':'#333'}" stroke-width="${ok?1.5:1}"/>`;
  const bee = beeInSVG(ok?234:160, ok?82:104, {scale:0.65, animate:false, glow:ok});
  const label = ok ? '<text x="220" y="68" fill="#FFD700" font-size="7">absolute</text>' : '';
  const f = flower(ok?90:160, ok?132:128,'#ff6b9d','#FFD700',ok?6:14,0.8);
  garden(el, ok, box+f+label+bee, 'position ✓', '#FFD700');
}
  },
  {
    id:'cm07', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Media query mobile',
    instruction:'Crie uma media query <code>@media (max-width: 768px)</code> que defina <code>font-size: 14px</code> para o <code>body</code>',
    hint:'@media (max-width: 768px) { body { font-size: 14px; } }',
    filename:'style.css', placeholder:'',
    validate: c => /@media\s*\(\s*max-width\s*:\s*768px\s*\)/i.test(c) && /font-size\s*:\s*14px/i.test(c),
    scene(el, ok) {
  // @media max-width:768px = abelha em tela de celular
  const phone = ok
    ? '<rect x="118" y="58" width="84" height="90" rx="10" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="2"/><rect x="126" y="68" width="68" height="52" rx="4" fill="rgba(255,215,0,0.07)"/><rect x="150" y="138" width="20" height="6" rx="3" fill="#FFD700" opacity="0.5"/>'
    : '<rect x="80" y="62" width="160" height="90" rx="6" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(ok?160:160, ok?97:95, {scale:ok?0.68:0.72, animate:ok, glow:ok});
  garden(el, ok, phone+bee, '@media 768px ✓', '#FFD700');
}
  },
  {
    id:'cm08', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Pseudo-elemento ::before',
    instruction:'Use <code>.icone::before</code> com <code>content: "★"</code>',
    hint:'.icone::before { content: "★"; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.icone\s*::\s*before\s*\{[^}]*content\s*:\s*["']★["'][^}]*\}/i.test(c),
    scene(el, ok) {
  // ::before content="★" = estrela aparece antes da abelha
  const star = ok
    ? '<text x="108" y="104" font-size="22" fill="#FFD700" opacity="0.9">★</text>'
    : '<text x="116" y="104" font-size="18" fill="#333" opacity="0.5">★</text>';
  const bee = beeInSVG(ok?178:160, 97, {animate:ok, glow:ok});
  const f = flower(ok?178:160, 122,'#ff6b9d','#FFD700',16,0.8);
  garden(el, ok, star+f+bee, '::before ✓', '#FFD700');
}
  },
  {
    id:'cm09', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Animação keyframe',
    instruction:'Crie um <code>@keyframes pulsar</code> que vá de <code>scale(1)</code> para <code>scale(1.1)</code> e aplique em <code>.btn</code>',
    hint:'@keyframes pulsar { from { transform: scale(1); } to { transform: scale(1.1); } } .btn { animation: pulsar 1s infinite alternate; }',
    filename:'style.css', placeholder:'',
    validate: c => /@keyframes\s+pulsar/i.test(c) && /scale\(1\.1\)/i.test(c) && /animation\s*:/i.test(c),
    scene(el, ok) {
  // @keyframes pulsar scale(1.1) = abelha maior pulsando
  const sc = ok ? 0.9 : 0.72;
  const bee = beeInSVG(160, 97, {scale:sc, animate:ok, glow:ok});
  const ring = ok
    ? '<circle cx="160" cy="97" r="34" fill="none" stroke="#FFD700" stroke-width="1.5" opacity="0.4"><animate attributeName="r" values="28;38;28" dur="1s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.5;0;0.5" dur="1s" repeatCount="indefinite"/></circle>'
    : '';
  const f = flower(160,125,'#a855f7','#FFD700',12,0.75);
  garden(el, ok, f+ring+bee, '@keyframes ✓', '#FFD700');
}
  },
  {
    id:'cm10', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Gradiente linear',
    instruction:'Defina um <code>background: linear-gradient(135deg, #FFD700, #5C3D7A)</code> no seletor <code>.hero</code>',
    hint:'.hero { background: linear-gradient(135deg, #FFD700, #5C3D7A); }',
    filename:'style.css', placeholder:'',
    validate: c => /\.hero\s*\{[^}]*linear-gradient[^}]*\}/i.test(c) && /#FFD700/i.test(c) && /#5C3D7A/i.test(c),
    scene(el, ok) {
  // linear-gradient(135deg,#FFD700,#5C3D7A) = abelha com fundo gradiente
  const grad = ok
    ? '<defs><linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.2"/><stop offset="100%" stop-color="#5C3D7A" stop-opacity="0.2"/></linearGradient></defs><rect x="40" y="62" width="240" height="84" rx="8" fill="url(#lg1)" stroke="#FFD700" stroke-width="1.2"/>'
    : '';
  const bee = beeInSVG(160, ok?104:97, {animate:ok, glow:ok});
  const f = flower(160,126,'#a855f7','#FFD700',10,0.7);
  garden(el, ok, grad+f+bee, 'gradient ✓', '#a855f7');
}
  },
  {
    id:'cm11', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Transform rotate',
    instruction:'Rotacione um elemento 45 graus: <code>transform: rotate(45deg)</code> no seletor <code>.losango</code>',
    hint:'.losango { transform: rotate(45deg); }',
    filename:'style.css', placeholder:'',
    validate: c => /\.losango\s*\{[^}]*transform\s*:\s*rotate\(45deg\)[^}]*\}/i.test(c),
    scene(el, ok) {
  // transform:rotate(45deg) = abelha rotacionada 45 graus
  const bee = beeInSVG(160, 97, {rotate: ok?45:0, animate:ok, glow:ok});
  const f = flower(160,128,'#ff6b9d','#FFD700',ok?5:16,0.8);
  garden(el, ok, f+bee, 'rotate(45deg) ✓', '#FFD700');
}
  },
  {
    id:'cm12', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Pseudo-classe nth-child',
    instruction:'Mude o fundo de itens pares de uma lista: <code>li:nth-child(even) { background: #222; }</code>',
    hint:'li:nth-child(even) { background: #222; }',
    filename:'style.css', placeholder:'',
    validate: c => /li\s*:\s*nth-child\s*\(\s*even\s*\)/i.test(c),
    scene(el, ok) {
  // :nth-child(even) = abelhas alternadas com cor diferente
  const bees = [0,1,2,3,4,5].map(i => {
    const x = 44 + i*48;
    const isEven = i%2===1;
    return beeInSVG(x, isEven&&ok ? 88 : 103, {scale:0.52, animate:isEven&&ok, body: isEven&&ok?'#a855f7':'#FFD700', stripe: isEven&&ok?'#FFD700':'#1a1a1a'});
  }).join('');
  const label = ok ? '<text x="160" y="60" text-anchor="middle" fill="#a855f7" font-size="7.5">:nth-child(even)</text>' : '';
  garden(el, ok, label+bees, ':nth-child ✓', '#a855f7');
}
  },
  {
    id:'cm13', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Seletor de atributo',
    instruction:'Estilize todos os inputs do tipo texto: <code>input[type="text"] { border: 1px solid #FFD700; }</code>',
    hint:'input[type="text"] { border: 1px solid #FFD700; }',
    filename:'style.css', placeholder:'',
    validate: c => /input\s*\[\s*type\s*=\s*["']text["']\s*\]/i.test(c),
    scene(el, ok) {
  // input[type="text"] border = input com borda dourada
  const inp = ok
    ? '<rect x="70" y="106" width="180" height="22" rx="5" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="2"/><line x1="82" y1="117" x2="130" y2="117" stroke="#FFD700" stroke-width="2" stroke-linecap="round"/>'
    : '<rect x="70" y="106" width="180" height="22" rx="5" fill="rgba(255,255,255,0.04)" stroke="#444" stroke-width="1"/>';
  const bee = beeInSVG(ok?218:160, ok?96:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, inp+bee, '[attr] ✓', '#FFD700');
}
  },
  {
    id:'cm14', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Z-index e stacking',
    instruction:'Defina <code>z-index: 10</code> em <code>.modal</code> e <code>z-index: 1</code> em <code>.overlay</code>, ambos com <code>position: fixed</code>',
    hint:'.modal { position: fixed; z-index: 10; } .overlay { position: fixed; z-index: 1; }',
    filename:'style.css', placeholder:'',
    validate: c => /z-index\s*:\s*10/i.test(c) && /z-index\s*:\s*1[^0]/i.test(c),
    scene(el, ok) {
  // z-index:10 modal = abelha na frente de tudo
  const overlay = '<rect x="0" y="0" width="320" height="200" fill="rgba(0,0,0,0.5)"/>';
  const modal = ok
    ? '<rect x="80" y="68" width="160" height="68" rx="8" fill="rgba(15,12,30,0.95)" stroke="#FFD700" stroke-width="2"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="8">.modal z-index:10</text>'
    : '';
  const bee = beeInSVG(160, ok?107:97, {animate:ok, glow:ok});
  garden(el, ok, ok?(overlay+modal+bee):bee, 'z-index ✓', '#FFD700');
}
  },
  {
    id:'cm15', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Object fit',
    instruction:'Defina <code>object-fit: cover</code> e <code>width: 100%; height: 200px</code> para o seletor <code>.thumb</code>',
    hint:'.thumb { width: 100%; height: 200px; object-fit: cover; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.thumb\s*\{[^}]*object-fit\s*:\s*cover[^}]*\}/i.test(c),
    scene(el, ok) {
  // object-fit:cover = abelha preenche o container sem distorcer
  const frame = `<rect x="80" y="68" width="160" height="80" rx="5" fill="rgba(255,215,0,0.06)" stroke="${ok?'#FFD700':'#333'}" stroke-width="${ok?1.5:1}"/>`;
  const bee = beeInSVG(160, ok?108:104, {scale:ok?0.9:0.72, animate:ok, glow:ok});
  const label = ok ? '<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="7.5">object-fit: cover</text>' : '';
  garden(el, ok, frame+label+bee, 'object-fit ✓', '#FFD700');
}
  },
  {
    id:'cm16', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Clip path',
    instruction:'Aplique <code>clip-path: circle(50%)</code> ao seletor <code>.avatar</code>',
    hint:'.avatar { clip-path: circle(50%); }',
    filename:'style.css', placeholder:'',
    validate: c => /\.avatar\s*\{[^}]*clip-path\s*:\s*circle\(50%\)[^}]*\}/i.test(c),
    scene(el, ok) {
  // clip-path:circle(50%) = abelha cortada em formato circular
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  const bee = beeInSVG(160, 97, {animate:ok, glow:ok, scale:0.85});
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient><clipPath id="circleClip"><circle cx="160" cy="97" r="${ok?38:200}"/></clipPath></defs>
    ${gardenBg(ok)}${flower(160,120,'#34d399','#FFD700',ok?0:14,0.8)}
    <g clip-path="url(#circleClip)">${bee}</g>
    ${ok?'<circle cx="160" cy="97" r="38" fill="none" stroke="#FFD700" stroke-width="2"/>':''}
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'clip-path ✓':'✎ aguardando código...'}</span></div>`;
  return;
}
  },
  {
    id:'cm17', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Scroll suave',
    instruction:'Adicione <code>scroll-behavior: smooth</code> ao <code>html</code>',
    hint:'html { scroll-behavior: smooth; }',
    filename:'style.css', placeholder:'',
    validate: c => /html\s*\{[^}]*scroll-behavior\s*:\s*smooth[^}]*\}/i.test(c),
    scene(el, ok) {
  // scroll-behavior:smooth = abelha desliza suavemente para a flor
  const beeX = ok ? 240 : 80;
  const bee = beeInSVG(beeX, 97, {animate:false, glow:ok});
  const trail = ok ? '<line x1="80" y1="97" x2="240" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.5"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="7.5">scroll-behavior: smooth</text>' : '';
  const f = flower(ok?250:80,120,'#ff6b9d','#FFD700',16,0.85);
  garden(el, ok, f+trail+bee, 'scroll-behavior ✓', '#FFD700');
}
  },
  {
    id:'cm18', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Aspect ratio',
    instruction:'Defina <code>aspect-ratio: 16 / 9</code> para o seletor <code>.video</code>',
    hint:'.video { aspect-ratio: 16 / 9; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.video\s*\{[^}]*aspect-ratio\s*:\s*16\s*\/\s*9[^}]*\}/i.test(c),
    scene(el, ok) {
  // aspect-ratio:16/9 = container com proporção de vídeo
  const box = ok
    ? '<rect x="30" y="76" width="260" height="146.25" rx="6" fill="rgba(255,215,0,0.05)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="70" text-anchor="middle" fill="#FFD700" font-size="7.5">aspect-ratio: 16/9</text>'
    : '<rect x="60" y="80" width="200" height="80" rx="6" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(160, ok?108:108, {animate:ok, glow:ok});
  const f = flower(160,138,'#a855f7','#FFD700',ok?6:14,0.75);
  garden(el, ok, box+f+bee, 'aspect-ratio ✓', '#FFD700');
}
  },
  {
    id:'cm19', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Filter blur',
    instruction:'Adicione <code>filter: blur(4px)</code> ao seletor <code>.fundo</code>',
    hint:'.fundo { filter: blur(4px); }',
    filename:'style.css', placeholder:'',
    validate: c => /\.fundo\s*\{[^}]*filter\s*:\s*blur\(4px\)[^}]*\}/i.test(c),
    scene(el, ok) {
  // filter:blur(4px) = jardim ao fundo desfocado, abelha nítida na frente
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  const flowers = flower(80,120,'#ff6b9d','#FFD700',18,0.85)+flower(240,120,'#a855f7','#FFD700',18,0.85)+flower(160,125,'#34d399','#FFD700',15,0.8);
  const bee = beeInSVG(160, 95, {animate:ok, glow:ok});
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient></defs>
    ${gardenBg(ok)}
    <g filter="${ok?'url(#blurBg)':'none'}">${flowers}</g>
    ${ok?'<filter id="blurBg"><feGaussianBlur stdDeviation="3"/></filter>':''}
    ${bee}
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'filter blur ✓':'✎ aguardando código...'}</span></div>`;
  return;
}
  },
  {
    id:'cm20', trail:'css', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Text overflow ellipsis',
    instruction:'Faça um texto longo ser cortado com reticências: <code>overflow: hidden; white-space: nowrap; text-overflow: ellipsis</code>',
    hint:'.titulo { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }',
    filename:'style.css', placeholder:'',
    validate: c => /text-overflow\s*:\s*ellipsis/i.test(c) && /white-space\s*:\s*nowrap/i.test(c) && /overflow\s*:\s*hidden/i.test(c),
    scene(el, ok) {
  // text-overflow:ellipsis = texto longo cortado com reticências
  const textLine = ok
    ? '<rect x="55" y="102" width="210" height="20" rx="4" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="1.2"/><clipPath id="textClip"><rect x="55" y="102" width="190" height="20"/></clipPath><text x="65" y="116" fill="#FFD700" font-size="8" clip-path="url(#textClip)">Abelha voa pelo jardim encan... </text>'
    : '<rect x="55" y="102" width="210" height="20" rx="4" fill="rgba(255,255,255,0.03)" stroke="#444" stroke-width="1"/><text x="65" y="116" fill="#555" font-size="8">Texto muito longo sem overflow hidden...</text>';
  const bee = beeInSVG(ok?250:160, ok?80:75, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, textLine+bee, 'ellipsis ✓', '#FFD700');
}
  },

  /* ========== CSS — AVANÇADO (20 níveis) ========== */
  {
    id:'ca01', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Container query',
    instruction:'Use <code>@container (min-width: 400px)</code> para mudar o layout de <code>.card</code>',
    hint:'.wrapper { container-type: inline-size; } @container (min-width: 400px) { .card { flex-direction: row; } }',
    filename:'style.css', placeholder:'',
    validate: c => /@container/i.test(c) && /container-type/i.test(c),
    scene(el, ok) {
  // @container = layout muda conforme tamanho do container
  const boxes = ok
    ? '<rect x="30" y="70" width="260" height="80" rx="6" fill="rgba(255,215,0,0.05)" stroke="#FFD700" stroke-width="1.5"/><text x="50" y="83" fill="#FFD700" font-size="7">@container</text><rect x="44" y="90" width="110" height="48" rx="4" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="1"/><rect x="166" y="90" width="110" height="48" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1"/>'
    : '<rect x="60" y="80" width="200" height="60" rx="6" fill="rgba(255,255,255,0.03)" stroke="#333" stroke-width="1"/>';
  const bee = beeInSVG(ok?221:160, ok?114:97, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, boxes+bee, '@container ✓', '#FFD700');
}
  },
  {
    id:'ca02', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'CSS Grid areas',
    instruction:'Defina um grid com <code>grid-template-areas</code> com header, main e footer',
    hint:'.layout { display:grid; grid-template-areas: "header" "main" "footer"; } .header{grid-area:header;} .main{grid-area:main;} .footer{grid-area:footer;}',
    filename:'style.css', placeholder:'',
    validate: c => /grid-template-areas/i.test(c) && /grid-area\s*:\s*header/i.test(c) && /grid-area\s*:\s*main/i.test(c),
    scene(el, ok) {
  // grid-template-areas = layout em zonas coloridas
  const areas = ok
    ? '<rect x="30" y="65" width="260" height="22" rx="3" fill="rgba(255,215,0,0.15)" stroke="#FFD700" stroke-width="1"/><text x="160" y="79" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">header</text><rect x="30" y="92" width="80" height="52" rx="3" fill="rgba(92,61,122,0.3)" stroke="#a855f7" stroke-width="1"/><text x="70" y="122" text-anchor="middle" fill="#a855f7" font-size="7.5">sidebar</text><rect x="116" y="92" width="174" height="52" rx="3" fill="rgba(52,211,153,0.15)" stroke="#34d399" stroke-width="1"/><text x="203" y="122" text-anchor="middle" fill="#34d399" font-size="8">main</text>'
    : '';
  const bee = beeInSVG(ok?203:160, ok?110:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, areas+bee, 'grid-areas ✓', '#FFD700');
}
  },
  {
    id:'ca03', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Custom property dinâmica',
    instruction:'Use <code>@property</code> para registrar uma variável CSS tipada: <code>@property --progresso { syntax: "<percentage>"; ... }</code>',
    hint:"@property --progresso { syntax: '<percentage>'; inherits: false; initial-value: 0%; }",
    filename:'style.css', placeholder:'',
    validate: c => /@property\s+--progresso/i.test(c) && /syntax/i.test(c),
    scene(el, ok) {
  // @property = variável CSS tipada com animação de porcentagem
  const ring = ok
    ? `<circle cx="160" cy="95" r="36" fill="none" stroke="#333" stroke-width="6"/><circle cx="160" cy="95" r="36" fill="none" stroke="#FFD700" stroke-width="6" stroke-dasharray="226" stroke-dashoffset="68" stroke-linecap="round" transform="rotate(-90 160 95)"/><text x="160" y="100" text-anchor="middle" fill="#FFD700" font-size="10" font-weight="bold">70%</text>`
    : `<circle cx="160" cy="95" r="36" fill="none" stroke="#222" stroke-width="6"/>`;
  const bee = beeInSVG(ok?218:160, ok?75:75, {scale:0.55, animate:ok, glow:ok});
  garden(el, ok, ring+bee, '@property ✓', '#FFD700');
}
  },
  {
    id:'ca04', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Houdini Paint Worklet',
    instruction:'Registre um paint worklet com <code>CSS.paintWorklet.addModule("worklet.js")</code> e use <code>background: paint(meu-fundo)</code>',
    hint:'CSS.paintWorklet.addModule("worklet.js"); .el { background: paint(meu-fundo); }',
    filename:'style.css', placeholder:'',
    validate: c => /paintWorklet/i.test(c) && /paint\(/i.test(c),
    scene(el, ok) {
  // Houdini paint worklet = padrão customizado no fundo
  const pattern = ok
    ? Array.from({length:6}, (_,i)=>Array.from({length:4},(_,j)=>`<circle cx="${40+i*48}" cy="${68+j*26}" r="3" fill="#FFD700" opacity="${0.1+j*0.06}"/>`).join('')).join('')
    : '';
  const bee = beeInSVG(160, ok?95:80, {animate:ok, glow:ok});
  const f = flower(160,122,'#a855f7','#FFD700',14,0.8);
  garden(el, ok, pattern+f+bee, 'Houdini ✓', '#FFD700');
}
  },
  {
    id:'ca05', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Scroll snap',
    instruction:'Defina <code>scroll-snap-type: x mandatory</code> no container e <code>scroll-snap-align: start</code> nos filhos',
    hint:'.slider { scroll-snap-type: x mandatory; overflow-x: scroll; } .slide { scroll-snap-align: start; }',
    filename:'style.css', placeholder:'',
    validate: c => /scroll-snap-type\s*:\s*x\s+mandatory/i.test(c) && /scroll-snap-align\s*:\s*start/i.test(c),
    scene(el, ok) {
  // scroll-snap = abelha "trava" exatamente em cima de uma flor
  const f1=flower(64,  112,'#ff6b9d','#FFD700',18,0.85);
  const f2=flower(160, 112,'#a855f7','#FFD700',18,0.85);
  const f3=flower(256, 112,'#34d399','#FFD700',18,0.85);
  const snap = ok ? '<line x1="64" y1="144" x2="64" y2="148" stroke="#FFD700" stroke-width="2"/><line x1="160" y1="144" x2="160" y2="148" stroke="#FFD700" stroke-width="2"/><line x1="256" y1="144" x2="256" y2="148" stroke="#FFD700" stroke-width="2"/>' : '';
  const bee = beeInSVG(ok?160:100, ok?94:80, {animate:false, glow:ok});
  garden(el, ok, f1+f2+f3+snap+bee, 'scroll-snap ✓', '#FFD700');
}
  },
  {
    id:'ca06', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Backdrop filter',
    instruction:'Adicione <code>backdrop-filter: blur(10px)</code> a um elemento semi-transparente',
    hint:'.glass { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); }',
    filename:'style.css', placeholder:'',
    validate: c => /backdrop-filter\s*:\s*blur\(10px\)/i.test(c),
    scene(el, ok) {
  // backdrop-filter:blur(10px) = vidro fosco com abelha atrás
  const flowers = flower(80,108,'#ff6b9d','#FFD700',16,0.85)+flower(240,108,'#a855f7','#FFD700',16,0.85);
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient>${ok?'<filter id="backdropBlur"><feGaussianBlur stdDeviation="4"/></filter>':''}</defs>
    ${gardenBg(ok)}${flowers}
    ${ok?`<rect x="90" y="70" width="140" height="68" rx="8" filter="url(#backdropBlur)" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>`:''}
    ${beeInSVG(160, ok?102:97, {animate:ok, glow:ok})}
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'backdrop-filter ✓':'✎ aguardando código...'}</span></div>`;
  return;
}
  },
  {
    id:'ca07', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'CSS Layers',
    instruction:'Declare camadas com <code>@layer base, components, utilities;</code> e defina regras dentro de um <code>@layer</code>',
    hint:'@layer base, components; @layer base { body { margin: 0; } }',
    filename:'style.css', placeholder:'',
    validate: c => /@layer/i.test(c) && /base/i.test(c),
    scene(el, ok) {
  // @layer = camadas visuais sobrepostas
  const layers = ok
    ? '<rect x="30" y="120" width="260" height="20" rx="3" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="0.8"/><text x="50" y="133" fill="#FFD700" font-size="7">@layer base</text><rect x="50" y="97" width="220" height="20" rx="3" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="0.8"/><text x="70" y="110" fill="#a855f7" font-size="7">@layer components</text><rect x="70" y="75" width="180" height="20" rx="3" fill="rgba(52,211,153,0.15)" stroke="#34d399" stroke-width="0.8"/><text x="90" y="88" fill="#34d399" font-size="7">@layer utilities</text>'
    : '';
  const bee = beeInSVG(ok?240:160, ok?64:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, layers+bee, '@layer ✓', '#FFD700');
}
  },
  {
    id:'ca08', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Subgrid',
    instruction:'Use <code>grid-template-columns: subgrid</code> em um filho de um grid para herdar as colunas do pai',
    hint:'.pai { display: grid; grid-template-columns: repeat(3,1fr); } .filho { grid-column: span 3; display: grid; grid-template-columns: subgrid; }',
    filename:'style.css', placeholder:'',
    validate: c => /grid-template-columns\s*:\s*subgrid/i.test(c),
    scene(el, ok) {
  // subgrid = abelhas filhas alinhadas com colunas do pai
  const cols = [66,160,254];
  const colLines = ok ? cols.map(x=>`<line x1="${x}" y1="62" x2="${x}" y2="148" stroke="#FFD700" stroke-width="0.5" opacity="0.3" stroke-dasharray="3 3"/>`).join('') : '';
  const bees = cols.map((x,i)=>beeInSVG(x, ok?90:90, {scale:0.58, animate:i===1&&ok, glow:i===1&&ok, body: i===1&&ok?'#FFE566':'#FFD700'})).join('');
  const label = ok ? '<text x="160" y="60" text-anchor="middle" fill="#FFD700" font-size="7.5">subgrid — colunas herdadas</text>' : '';
  const flowers = cols.map((x,i)=>flower(x,115,['#ff6b9d','#a855f7','#34d399'][i],'#FFD700',18,0.8)).join('');
  garden(el, ok, colLines+label+flowers+bees, 'subgrid ✓', '#FFD700');
}
  },
  {
    id:'ca09', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Color scheme dark/light',
    instruction:'Adicione <code>color-scheme: dark light</code> ao <code>:root</code> e use <code>@media (prefers-color-scheme: dark)</code>',
    hint:':root { color-scheme: dark light; } @media (prefers-color-scheme: dark) { body { background: #111; } }',
    filename:'style.css', placeholder:'',
    validate: c => /color-scheme/i.test(c) && /prefers-color-scheme/i.test(c),
    scene(el, ok) {
  // color-scheme dark/light = abelha em modo claro vs escuro
  const bg = ok ? 'rgba(255,255,255,0.08)' : 'transparent';
  const bee = beeInSVG(160, 95, {animate:ok, glow:ok, wing: ok?'#6ee7b7':'#AEE0FF'});
  const label = ok ? '<text x="160" y="60" text-anchor="middle" fill="#FFD700" font-size="7.5">prefers-color-scheme ✓</text>' : '';
  const f = flower(160,122,'#34d399','#FFD700',16,0.85);
  garden(el, ok, `<rect x="30" y="64" width="260" height="82" rx="6" fill="${bg}"/>`+label+f+bee, 'color-scheme ✓', '#34d399');
}
  },
  {
    id:'ca10', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'View transition',
    instruction:'Ative view transitions com <code>@view-transition { navigation: auto; }</code> e nomeie um elemento com <code>view-transition-name</code>',
    hint:'@view-transition { navigation: auto; } .card { view-transition-name: card-hero; }',
    filename:'style.css', placeholder:'',
    validate: c => /@view-transition/i.test(c) && /view-transition-name/i.test(c),
    scene(el, ok) {
  // view-transition = abelha "transiciona" de posição com efeito
  const bee1 = beeInSVG(ok?80:160,  ok?95:95, {scale:0.65, animate:false, wing:'#AEE0FF'});
  const bee2 = ok ? beeInSVG(240, 95, {scale:0.72, animate:true, glow:true}) : '';
  const arrow = ok ? '<line x1="110" y1="97" x2="208" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/><text x="160" y="86" text-anchor="middle" fill="#FFD700" font-size="7.5">view-transition</text>' : '';
  const f = flower(240,122,'#a855f7','#FFD700',16,0.85);
  garden(el, ok, f+arrow+bee1+bee2, 'view-transition ✓', '#FFD700');
}
  },
  {
    id:'ca11', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Conic gradient',
    instruction:'Crie um gráfico de pizza com <code>background: conic-gradient(#FFD700 0% 40%, #5C3D7A 40% 100%)</code>',
    hint:'.pizza { background: conic-gradient(#FFD700 0% 40%, #5C3D7A 40% 100%); border-radius: 50%; }',
    filename:'style.css', placeholder:'',
    validate: c => /conic-gradient/i.test(c) && /#FFD700/i.test(c),
    scene(el, ok) {
  // conic-gradient = pizza chart com cores da abelha
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  const bee = beeInSVG(160, ok?80:80, {scale:0.65, animate:ok, glow:ok});
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient></defs>
    ${gardenBg(ok)}
    ${ok?`<path d="M160,120 L160,88 A32,32 0 0,1 192,120 Z" fill="#FFD700" opacity="0.9"/>
    <path d="M160,120 L192,120 A32,32 0 1,1 160,88 Z" fill="#5C3D7A" opacity="0.9"/>
    <circle cx="160" cy="120" r="10" fill="#1a1a2a"/>
    <text x="160" y="167" text-anchor="middle" fill="#FFD700" font-size="7.5">conic-gradient</text>`:''}
    ${bee}
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'conic-gradient ✓':'✎ aguardando código...'}</span></div>`;
  return;
}
  },
  {
    id:'ca12', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'CSS nesting nativo',
    instruction:'Use CSS nesting nativo: dentro de <code>.card</code>, aninhe <code>&:hover</code> com uma cor diferente',
    hint:'.card { background: #222; &:hover { background: #333; } }',
    filename:'style.css', placeholder:'',
    validate: c => /\.card\s*\{[^}]*&\s*:\s*hover/i.test(c) || /\.card\s*\{[\s\S]*&:hover/i.test(c),
    scene(el, ok) {
  // CSS nesting &:hover = abelha dentro de bloco aninhado
  const nest = ok
    ? '<rect x="60" y="64" width="200" height="82" rx="6" fill="rgba(255,215,0,0.06)" stroke="#FFD700" stroke-width="1.5"/><text x="76" y="79" fill="#FFD700" font-size="8">.card {</text><text x="92" y="93" fill="#a855f7" font-size="7.5">  &amp;:hover {</text><text x="108" y="106" fill="#34d399" font-size="7">    background: #333</text><text x="92" y="119" fill="#a855f7" font-size="7.5">  }</text><text x="76" y="133" fill="#FFD700" font-size="8">}</text>'
    : '';
  const bee = beeInSVG(ok?230:160, ok?95:80, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, nest+bee, 'CSS nesting ✓', '#FFD700');
}
  },
  {
    id:'ca13', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Logical properties',
    instruction:'Use propriedades lógicas: <code>margin-inline: auto</code> e <code>padding-block: 16px</code>',
    hint:'.caixa { margin-inline: auto; padding-block: 16px; }',
    filename:'style.css', placeholder:'',
    validate: c => /margin-inline\s*:\s*auto/i.test(c) && /padding-block\s*:/i.test(c),
    scene(el, ok) {
  // logical properties margin-inline:auto = abelha centralizada logicamente
  const arrow = ok
    ? '<line x1="40" y1="97" x2="114" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.6"/><line x1="206" y1="97" x2="280" y2="97" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.6"/><text x="160" y="66" text-anchor="middle" fill="#FFD700" font-size="7.5">margin-inline: auto</text>'
    : '';
  const bee = beeInSVG(ok?160:80, 97, {animate:ok, glow:ok});
  const f = flower(160,122,'#34d399','#FFD700',16,0.85);
  garden(el, ok, arrow+f+bee, 'logical props ✓', '#FFD700');
}
  },
  {
    id:'ca14', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Has selector',
    instruction:'Use <code>:has()</code> para estilizar um <code>.form</code> que contém um input inválido: <code>.form:has(input:invalid)</code>',
    hint:'.form:has(input:invalid) { border: 2px solid red; }',
    filename:'style.css', placeholder:'',
    validate: c => /:has\s*\(/i.test(c) && /:invalid/i.test(c),
    scene(el, ok) {
  // :has() = form com input inválido (borda vermelha)
  const form = ok
    ? '<rect x="65" y="72" width="190" height="64" rx="6" fill="rgba(239,68,68,0.08)" stroke="#ef4444" stroke-width="2"/><text x="160" y="88" text-anchor="middle" fill="#ef4444" font-size="7.5">.form:has(input:invalid)</text><rect x="82" y="96" width="156" height="18" rx="4" fill="none" stroke="#ef4444" stroke-width="1.5"/><text x="160" y="108" text-anchor="middle" fill="#ef4444" font-size="7" opacity="0.7">✗ campo inválido</text>'
    : '<rect x="65" y="80" width="190" height="48" rx="6" fill="rgba(255,255,255,0.03)" stroke="#444" stroke-width="1"/>';
  const bee = beeInSVG(ok?232:160, ok?76:80, {scale:0.6, animate:ok, glow:ok});
  garden(el, ok, form+bee, ':has() ✓', '#ef4444');
}
  },
  {
    id:'ca15', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Animation timeline scroll',
    instruction:'Vincule uma animação ao scroll com <code>animation-timeline: scroll()</code>',
    hint:'.barra { animation: crescer linear; animation-timeline: scroll(); } @keyframes crescer { from{width:0} to{width:100%} }',
    filename:'style.css', placeholder:'',
    validate: c => /animation-timeline\s*:\s*scroll/i.test(c),
    scene(el, ok) {
  // animation-timeline:scroll() = barra que cresce com o scroll
  const bar = ok
    ? '<rect x="44" y="102" width="232" height="12" rx="6" fill="#1a1a2a" stroke="#333"/><rect x="44" y="102" width="170" height="12" rx="6" fill="#FFD700"><animate attributeName="width" from="0" to="170" dur="2s" repeatCount="indefinite"/></rect><text x="160" y="128" text-anchor="middle" fill="#FFD700" font-size="7.5">scroll animation-timeline</text>'
    : '<rect x="44" y="102" width="232" height="12" rx="6" fill="#1a1a2a" stroke="#333"/><rect x="44" y="102" width="40" height="12" rx="6" fill="#333"/>';
  const bee = beeInSVG(ok?214:160, ok?85:80, {scale:0.72, animate:ok, glow:ok});
  garden(el, ok, bar+bee, 'scroll timeline ✓', '#FFD700');
}
  },
  {
    id:'ca16', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Forced colors / high contrast',
    instruction:'Use <code>@media (forced-colors: active)</code> para ajustar cores em modo de alto contraste',
    hint:'@media (forced-colors: active) { .btn { border: 2px solid ButtonText; } }',
    filename:'style.css', placeholder:'',
    validate: c => /forced-colors\s*:\s*active/i.test(c),
    scene(el, ok) {
  // forced-colors:active = abelha com cores de alto contraste
  const stripe = ok ? '#000' : '#1a1a1a';
  const body   = ok ? '#fff' : '#FFD700';
  const wing   = ok ? '#000' : '#AEE0FF';
  const bee = beeInSVG(160, 95, {stripe, body, wing, animate:ok, glow:false});
  const label = ok ? '<text x="160" y="60" text-anchor="middle" fill="#fff" font-size="7.5">forced-colors: active</text>' : '';
  const f = flower(160,122,ok?'#fff':'#ff6b9d',ok?'#000':'#FFD700',16,0.85);
  garden(el, ok, label+f+bee, 'forced-colors ✓', '#FFD700');
}
  },
  {
    id:'ca17', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Mask image',
    instruction:'Aplique <code>mask-image: linear-gradient(to bottom, black, transparent)</code> ao seletor <code>.fade</code>',
    hint:'.fade { mask-image: linear-gradient(to bottom, black, transparent); }',
    filename:'style.css', placeholder:'',
    validate: c => /mask-image\s*:\s*linear-gradient/i.test(c) && /transparent/i.test(c),
    scene(el, ok) {
  // mask-image:linear-gradient to bottom = abelha desaparece em fade
  el.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;';
  const bee = beeInSVG(160, ok?80:80, {animate:ok, glow:ok});
  el.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="gSky" cx="50%" cy="0%" r="100%"><stop offset="0%" stop-color="${ok?'#2A1855':'#15102e'}"/><stop offset="100%" stop-color="${ok?'#0D0820':'#080510'}"/></radialGradient><radialGradient id="gGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFD700" stop-opacity="0.35"/><stop offset="100%" stop-color="#FFD700" stop-opacity="0"/></radialGradient>${ok?'<linearGradient id="maskGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="50%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="fadeMask"><rect x="0" y="0" width="320" height="200" fill="url(#maskGrad)"/></mask>':''}</defs>
    ${gardenBg(ok)}
    ${flower(160,125,'#34d399','#FFD700',15,0.8)}
    ${ok?`<g mask="url(#fadeMask)">${bee}</g>`:bee}
  </svg>
  <div style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);white-space:nowrap;"><span style="background:${ok?'#FFD700':'rgba(20,18,35,0.9)'};color:${ok?'#111':'#555'};padding:4px 14px;border-radius:20px;font-size:0.8rem;font-weight:700;border:1px solid ${ok?'#FFD700':'#333'};">${ok?'mask-image ✓':'✎ aguardando código...'}</span></div>`;
  return;
}
  },
  {
    id:'ca18', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Contain layout',
    instruction:'Use <code>contain: layout paint</code> para otimizar a renderização do seletor <code>.widget</code>',
    hint:'.widget { contain: layout paint; }',
    filename:'style.css', placeholder:'',
    validate: c => /\.widget\s*\{[^}]*contain\s*:\s*layout\s+paint[^}]*\}/i.test(c),
    scene(el, ok) {
  // contain:layout paint = abelha isolada em container otimizado
  const box = ok
    ? '<rect x="72" y="66" width="176" height="80" rx="6" fill="rgba(255,215,0,0.05)" stroke="#FFD700" stroke-width="1.8" stroke-dasharray="8 3"/><text x="90" y="80" fill="#FFD700" font-size="7.5">contain: layout paint</text>'
    : '';
  const bee = beeInSVG(160, ok?108:97, {animate:ok, glow:ok});
  const f = flower(160,125,'#a855f7','#FFD700',ok?6:14,0.75);
  garden(el, ok, box+f+bee, 'contain ✓', '#FFD700');
}
  },
  {
    id:'ca19', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Text wrap balance',
    instruction:'Adicione <code>text-wrap: balance</code> a títulos para distribuição equilibrada de texto',
    hint:'h1, h2 { text-wrap: balance; }',
    filename:'style.css', placeholder:'',
    validate: c => /text-wrap\s*:\s*balance/i.test(c),
    scene(el, ok) {
  // text-wrap:balance = flores distribuídas de forma equilibrada
  const f1=flower(80, 108,'#ff6b9d','#FFD700',18,0.85); const f2=flower(160,108,'#a855f7','#FFD700',18,0.85); const f3=flower(240,108,'#34d399','#FFD700',18,0.85);
  const balance = ok
    ? '<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="8.5" font-weight="bold" style="word-spacing:14px">text-wrap: balance</text>'
    : '<text x="80" y="63" fill="#555" font-size="8">text-wrap: unset que fica torto</text>';
  const bee = beeInSVG(ok?160:60, ok?82:75, {scale:0.65, animate:ok, glow:ok});
  garden(el, ok, balance+f1+f2+f3+bee, 'text-wrap ✓', '#FFD700');
}
  },
  {
    id:'ca20', trail:'css', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Will-change otimizado',
    instruction:'Use <code>will-change: transform</code> em elementos animados e <code>will-change: auto</code> após a animação terminar',
    hint:'.animando { will-change: transform; } .parado { will-change: auto; }',
    filename:'style.css', placeholder:'',
    validate: c => /will-change\s*:\s*transform/i.test(c) && /will-change\s*:\s*auto/i.test(c),
    scene(el, ok) {
  // will-change:transform + auto = abelha animando, depois pousando
  const bee1 = beeInSVG(ok?110:160, ok?80:80, {scale:0.72, animate:ok, glow:false});
  const bee2 = ok ? beeInSVG(222, 118, {scale:0.72, animate:false, glow:true}) : '';
  const label1 = ok ? '<text x="110" y="68" text-anchor="middle" fill="#FFD700" font-size="6.5">will-change: transform</text>' : '';
  const label2 = ok ? '<text x="222" y="106" text-anchor="middle" fill="#34d399" font-size="6.5">will-change: auto</text>' : '';
  const f = flower(ok?222:160, ok?130:122,'#34d399','#FFD700',ok?5:16,0.85);
  garden(el, ok, f+label1+label2+bee1+bee2, 'will-change ✓', '#FFD700');
}
  },
  /* ========== JS — INICIANTE (20 níveis) ========== */
  {
    id:'ji01', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Variável e alert',
    instruction:'Declare uma variável <code>const nome = "Abelha"</code> e chame <code>alert(nome)</code>',
    hint:'const nome = "Abelha"; alert(nome);',
    filename:'app.js', placeholder:'',
    validate: c => /const\s+nome\s*=\s*["']Abelha["']/.test(c) && /alert\s*\(\s*nome\s*\)/.test(c),
    scene(el,ok){const bee=beeInSVG(160,ok?95:80,{animate:ok,glow:ok});const tag=ok?'<rect x="110" y="58" width="100" height="16" rx="8" fill="rgba(255,215,0,0.15)" stroke="#FFD700" stroke-width="1"/><text x="160" y="69" text-anchor="middle" fill="#FFD700" font-size="7.5">const nome="Abelha"</text>':'';const f=flower(160,120,'#FFD700','#ff9c00',16,0.8);garden(el,ok,tag+f+bee,'const ✓','#FFD700');}
  },
  {
    id:'ji02', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'console.log',
    instruction:'Use <code>console.log("Olá, Dev!")</code> para exibir a mensagem',
    hint:'console.log("Olá, Dev!");',
    filename:'app.js', placeholder:'',
    validate: c => /console\.log\s*\(\s*["']Olá,\s*Dev!["']\s*\)/.test(c),
    scene(el,ok){const bee=beeInSVG(ok?200:160,ok?95:80,{animate:ok,glow:ok});const console_svg=ok?'<rect x="46" y="112" width="140" height="24" rx="4" fill="rgba(20,18,35,0.9)" stroke="#34d399" stroke-width="1.2"/><text x="52" y="120" fill="#34d399" font-size="7">></text><text x="62" y="120" fill="#aaa" font-size="7">Olá, Dev!</text>':'';const f=flower(160,120,'#34d399','#FFD700',16,0.8);garden(el,ok,console_svg+f+bee,'console.log ✓','#34d399');}
  },
  {
    id:'ji03', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Operações matemáticas',
    instruction:'Calcule <code>const resultado = 10 + 5 * 2</code> e exiba com <code>console.log</code>',
    hint:'const resultado = 10 + 5 * 2; console.log(resultado);',
    filename:'app.js', placeholder:'',
    validate: c => /const\s+resultado\s*=\s*10\s*\+\s*5\s*\*\s*2/.test(c) && /console\.log\s*\(\s*resultado\s*\)/.test(c),
    scene(el,ok){const beeX=ok?160:80;const bee=beeInSVG(beeX,ok?95:85,{animate:ok,glow:ok});const eq=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">10 + 5 × 2 = 20</text>':'<text x="120" y="62" fill="#555" font-size="8">10 + 5 * 2</text>';const f=flower(160,120,'#fbbf24','#FFD700',16,0.8);garden(el,ok,eq+f+bee,'math ✓','#FFD700');}
  },
  {
    id:'ji04', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'If / else',
    instruction:'Escreva um <code>if</code>/<code>else</code> que verifique se <code>idade >= 18</code> e exiba "maior" ou "menor"',
    hint:'const idade = 20; if (idade >= 18) { console.log("maior"); } else { console.log("menor"); }',
    filename:'app.js', placeholder:'',
    validate: c => /if\s*\(/.test(c) && /else\s*\{/.test(c) && />=\s*18/.test(c),
    scene(el,ok){const fork=ok?'<line x1="160" y1="62" x2="160" y2="82" stroke="#FFD700" stroke-width="1.5"/><line x1="160" y1="82" x2="100" y2="102" stroke="#FFD700" stroke-width="1.5"/><line x1="160" y1="82" x2="220" y2="102" stroke="#555" stroke-width="1.5" stroke-dasharray="4 3"/><text x="95" y="115" text-anchor="middle" fill="#34d399" font-size="8">maior</text><text x="225" y="115" text-anchor="middle" fill="#ef4444" font-size="8">menor</text>':'';const bee=beeInSVG(ok?95:160,ok?104:80,{animate:ok,glow:ok,scale:0.65});const f=flower(ok?95:160,ok?125:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,fork+f+bee,'if/else ✓','#FFD700');}
  },
  {
    id:'ji05', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'For loop',
    instruction:'Use um <code>for</code> para exibir os números de 1 a 5 com <code>console.log</code>',
    hint:'for (let i = 1; i <= 5; i++) { console.log(i); }',
    filename:'app.js', placeholder:'',
    validate: c => /for\s*\(/.test(c) && /console\.log\s*\(/.test(c) && /i\+\+/.test(c),
    scene(el,ok){const bees=ok?[50,100,150,200,250].map((x,i)=>beeInSVG(x,ok?95+(i%2)*10:90,{scale:0.5,animate:i===2&&ok,body:['#FFD700','#FFE566','#FFD700','#FFE566','#FFD700'][i]})).join(''): beeInSVG(160,85,{scale:0.72,animate:false});const label=ok?'<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="7.5">for i = 1 a 5</text>':'';const f=flower(250,120,'#ff6b9d','#FFD700',10,0.8);garden(el,ok,label+f+bees,'for ✓','#FFD700');}
  },
  {
    id:'ji06', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Função simples',
    instruction:'Crie uma <code>function somar(a, b)</code> que retorne <code>a + b</code> e chame-a',
    hint:'function somar(a, b) { return a + b; } console.log(somar(3, 4));',
    filename:'app.js', placeholder:'',
    validate: c => /function\s+somar\s*\(\s*a\s*,\s*b\s*\)/.test(c) && /return\s+a\s*\+\s*b/.test(c),
    scene(el,ok){const bee=beeInSVG(160,ok?95:80,{animate:ok,glow:ok});const fn=ok?'<rect x="96" y="58" width="128" height="24" rx="5" fill="rgba(92,61,122,0.4)" stroke="#a855f7" stroke-width="1"/><text x="160" y="68" text-anchor="middle" fill="#FFD700" font-size="7.5">function somar(a,b)</text><text x="160" y="78" text-anchor="middle" fill="#a855f7" font-size="7">return a + b</text>':'';const f=flower(160,122,'#a855f7','#FFD700',16,0.8);garden(el,ok,fn+f+bee,'function ✓','#a855f7');}
  },
  {
    id:'ji07', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Array básico',
    instruction:'Crie um array <code>const frutas = ["maçã", "uva", "pera"]</code> e exiba o segundo elemento',
    hint:'const frutas = ["maçã", "uva", "pera"]; console.log(frutas[1]);',
    filename:'app.js', placeholder:'',
    validate: c => /const\s+frutas\s*=\s*\[/.test(c) && /frutas\[1\]/.test(c),
    scene(el,ok){const items=ok?['maçã','uva','pera']:['?','?','?'];const flowers=[80,160,240].map((x,i)=>{const f=flower(x,112,['#ff6b9d','#a855f7','#34d399'][i],'#FFD700',18,0.85);const lbl=`<text x="${x}" y="138" text-anchor="middle" fill="#aaa" font-size="7">${items[i]}</text>`;return f+lbl;}).join('');const bee=beeInSVG(ok?80:160,ok?86:80,{scale:0.65,animate:ok,glow:ok});garden(el,ok,flowers+bee,'array ✓','#FFD700');}
  },
  {
    id:'ji08', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Objeto literal',
    instruction:'Crie <code>const pessoa = { nome: "Ana", idade: 25 }</code> e exiba <code>pessoa.nome</code>',
    hint:'const pessoa = { nome: "Ana", idade: 25 }; console.log(pessoa.nome);',
    filename:'app.js', placeholder:'',
    validate: c => /const\s+pessoa\s*=\s*\{/.test(c) && /nome\s*:\s*["']Ana["']/.test(c) && /pessoa\.nome/.test(c),
    scene(el,ok){const obj=ok?'<rect x="72" y="68" width="176" height="54" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.2"/><text x="88" y="82" fill="#FFD700" font-size="7.5">{</text><text x="100" y="94" fill="#aaa" font-size="7">nome: "Ana",</text><text x="100" y="106" fill="#aaa" font-size="7">idade: 25</text><text x="88" y="118" fill="#FFD700" font-size="7.5">}</text>':'';const bee=beeInSVG(ok?218:160,ok?95:80,{scale:0.72,animate:ok,glow:ok});const f=flower(ok?218:160,ok?122:120,'#a855f7','#FFD700',ok?14:16,0.8);garden(el,ok,obj+f+bee,'object ✓','#FFD700');}
  },
  {
    id:'ji09', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Template literal',
    instruction:'Use template literal para exibir: <code>`Olá, ${nome}!`</code>',
    hint:'const nome = "Dev"; console.log(`Olá, ${nome}!`);',
    filename:'app.js', placeholder:'',
    validate: c => /`[^`]*\$\{nome\}[^`]*`/.test(c),
    scene(el,ok){const bee=beeInSVG(160,ok?95:80,{animate:ok,glow:ok});const tmpl=ok?'<rect x="70" y="58" width="180" height="20" rx="8" fill="rgba(92,61,122,0.5)" stroke="#a855f7" stroke-width="1"/><text x="160" y="72" text-anchor="middle" fill="#FFD700" font-size="8">`Olá, ${nome}!`</text>':'';const f=flower(160,120,'#a855f7','#FFD700',16,0.8);garden(el,ok,tmpl+f+bee,'template literal ✓','#a855f7');}
  },
  {
    id:'ji10', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Arrow function',
    instruction:'Reescreva uma função como arrow: <code>const dobrar = (n) => n * 2</code>',
    hint:'const dobrar = (n) => n * 2; console.log(dobrar(5));',
    filename:'app.js', placeholder:'',
    validate: c => /const\s+dobrar\s*=\s*\(?\s*n\s*\)?\s*=>/.test(c) && /n\s*\*\s*2/.test(c),
    scene(el,ok){const bee=beeInSVG(160,ok?95:80,{animate:ok,glow:ok});const arrow=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="8">(n) => n * 2</text>':'<text x="130" y="62" fill="#555" font-size="8">function(n){...}</text>';const f=flower(160,122,'#fbbf24','#FFD700',16,0.8);garden(el,ok,arrow+f+bee,'arrow fn ✓','#FFD700');}
  },
  {
    id:'ji11', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Array forEach',
    instruction:'Use <code>.forEach()</code> para exibir cada item de um array no console',
    hint:'["a","b","c"].forEach(item => console.log(item));',
    filename:'app.js', placeholder:'',
    validate: c => /\.forEach\s*\(/.test(c) && /console\.log/.test(c),
    scene(el,ok){const bees=ok?['a','b','c'].map((v,i)=>beeInSVG(80+i*80,95,{scale:0.65,animate:i===1&&ok,body:'#FFD700'})).join(''):beeInSVG(160,80,{scale:0.72,animate:false});const label=ok?'<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="7.5">.forEach()</text>':'';const flowers=[80,160,240].map(x=>flower(x,120,'#34d399','#FFD700',14,0.8)).join('');garden(el,ok,label+flowers+bees,'forEach ✓','#34d399');}
  },
  {
    id:'ji12', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Array map',
    instruction:'Use <code>.map()</code> para dobrar todos os números de <code>[1, 2, 3]</code>',
    hint:'const dobros = [1,2,3].map(n => n * 2); console.log(dobros);',
    filename:'app.js', placeholder:'',
    validate: c => /\.map\s*\(/.test(c) && /\*\s*2/.test(c),
    scene(el,ok){const bees=ok?[1,2,3].map((v,i)=>beeInSVG(80+i*80,95,{scale:0.65+v*0.08,animate:i===2&&ok,body:'#FFD700'})).join(''):beeInSVG(160,80,{scale:0.72,animate:false});const label=ok?'<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="7.5">[1,2,3].map(n=>n*2)</text>':'';const flowers=[80,160,240].map((x,i)=>flower(x,120,'#ff6b9d','#FFD700',14+i*3,0.8)).join('');garden(el,ok,label+flowers+bees,'map ✓','#FFD700');}
  },
  {
    id:'ji13', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Array filter',
    instruction:'Use <code>.filter()</code> para manter apenas números maiores que 3 de <code>[1,2,3,4,5]</code>',
    hint:'const maiores = [1,2,3,4,5].filter(n => n > 3); console.log(maiores);',
    filename:'app.js', placeholder:'',
    validate: c => /\.filter\s*\(/.test(c) && />\s*3/.test(c),
    scene(el,ok){const all=[1,2,3,4,5];const kept=ok?[4,5]:all;const bees=all.map((v,i)=>{const x=44+i*56;const isKept=v>3;return beeInSVG(x,isKept&&ok?85:95,{scale:0.55,animate:isKept&&ok,body:isKept&&ok?'#FFD700':'#555',stripe:isKept&&ok?'#1a1a1a':'#333'});}).join('');const label=ok?'<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="7.5">.filter(n => n > 3)</text>':'';const f=flower(212,120,'#34d399','#FFD700',14,0.8);garden(el,ok,label+f+bees,'filter ✓','#34d399');}
  },
  {
    id:'ji14', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Destructuring de objeto',
    instruction:'Use destructuring: <code>const { nome, idade } = pessoa</code>',
    hint:'const pessoa = { nome: "Ana", idade: 25 }; const { nome, idade } = pessoa; console.log(nome);',
    filename:'app.js', placeholder:'',
    validate: c => /const\s*\{\s*nome[\s,]/.test(c) && /=\s*pessoa/.test(c),
    scene(el,ok){const obj=ok?'<rect x="64" y="68" width="100" height="48" rx="4" fill="rgba(20,15,40,0.85)" stroke="#555" stroke-width="1"/><text x="74" y="82" fill="#aaa" font-size="7">{ nome: "Ana",</text><text x="74" y="94" fill="#aaa" font-size="7">  idade: 25 }</text>':'';const dest=ok?'<rect x="172" y="68" width="100" height="48" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.2"/><text x="182" y="82" fill="#FFD700" font-size="7">const {</text><text x="192" y="94" fill="#FFD700" font-size="7">  nome, idade</text><text x="182" y="106" fill="#FFD700" font-size="7">} = pessoa</text>':'';const arrow=ok?'<line x1="164" y1="92" x2="172" y2="92" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="3 2"/>':'';const bee=beeInSVG(ok?222:160,ok?125:80,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?222:160,ok?140:122,'#a855f7','#FFD700',ok?8:16,0.8);garden(el,ok,obj+dest+arrow+f+bee,'destructuring ✓','#FFD700');}
  },
  {
    id:'ji15', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Spread operator',
    instruction:'Use <code>...</code> para combinar dois arrays: <code>[...a, ...b]</code>',
    hint:'const a = [1,2]; const b = [3,4]; const c = [...a,...b]; console.log(c);',
    filename:'app.js', placeholder:'',
    validate: c => /\[\s*\.\.\./.test(c) && /,\s*\.\.\./.test(c),
    scene(el,ok){const arr1='<rect x="44" y="88" width="80" height="22" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1"/><text x="84" y="102" text-anchor="middle" fill="#FFD700" font-size="7.5">[1, 2]</text>';const arr2='<rect x="134" y="88" width="80" height="22" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1"/><text x="174" y="102" text-anchor="middle" fill="#FFD700" font-size="7.5">[3, 4]</text>';const merged=ok?'<rect x="86" y="118" width="148" height="22" rx="4" fill="rgba(92,61,122,0.3)" stroke="#a855f7" stroke-width="1.5"/><text x="160" y="132" text-anchor="middle" fill="#a855f7" font-size="7.5">[...a, ...b]</text>':'';const bee=beeInSVG(ok?160:160,ok?76:76,{scale:0.65,animate:ok,glow:ok});garden(el,ok,arr1+arr2+merged+bee,'spread ✓','#a855f7');}
  },
  {
    id:'ji16', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'Ternário',
    instruction:'Use o operador ternário: <code>const msg = x > 0 ? "positivo" : "negativo"</code>',
    hint:'const x = 5; const msg = x > 0 ? "positivo" : "negativo"; console.log(msg);',
    filename:'app.js', placeholder:'',
    validate: c => /\?\s*["']positivo["']\s*:\s*["']negativo["']/.test(c),
    scene(el,ok){const cond='<line x1="160" y1="62" x2="160" y2="82" stroke="#FFD700" stroke-width="1.5"/><line x1="160" y1="82" x2="100" y2="102" stroke="#34d399" stroke-width="1.5"/><line x1="160" y1="82" x2="220" y2="102" stroke="#ef4444" stroke-width="1.5"/><text x="100" y="115" text-anchor="middle" fill="#34d399" font-size="8">positivo</text><text x="220" y="115" text-anchor="middle" fill="#ef4444" font-size="8">negativo</text>';const bee=beeInSVG(ok?100:160,ok?104:80,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?100:160,ok?124:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,cond+f+bee,'ternário ✓','#FFD700');}
  },
  {
    id:'ji17', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'DOM: querySelector',
    instruction:'Selecione um elemento pelo seletor <code>".titulo"</code> usando <code>document.querySelector</code>',
    hint:'const titulo = document.querySelector(".titulo"); console.log(titulo);',
    filename:'app.js', placeholder:'',
    validate: c => /document\.querySelector\s*\(\s*["']\.titulo["']\s*\)/.test(c),
    scene(el,ok){const dom='<rect x="68" y="68" width="184" height="60" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="84" y="82" fill="#FFD700" font-size="7.5">document</text><line x1="100" y1="84" x2="100" y2="100" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2"/><rect x="88" y="100" width="100" height="16" rx="4" fill="rgba(255,215,0,0.12)" stroke="#FFD700" stroke-width="1"/><text x="138" y="111" text-anchor="middle" fill="#FFD700" font-size="7">.titulo</text>';const bee=beeInSVG(ok?210:160,ok?112:80,{scale:0.65,animate:ok,glow:ok});garden(el,ok,dom+bee,'querySelector ✓','#FFD700');}
  },
  {
    id:'ji18', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'DOM: innerText',
    instruction:'Mude o texto de um elemento: <code>el.innerText = "Abelha Dev"</code>',
    hint:'const el = document.querySelector("h1"); el.innerText = "Abelha Dev";',
    filename:'app.js', placeholder:'',
    validate: c => /\.innerText\s*=\s*["']Abelha Dev["']/.test(c),
    scene(el,ok){const el_vis='<rect x="80" y="88" width="160" height="28" rx="5" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="106" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">Abelha Dev</text>';const bee=beeInSVG(ok?240:160,ok?80:75,{scale:0.65,animate:ok,glow:ok});const arrow=ok?'<line x1="218" y1="86" x2="218" y2="96" stroke="#FFD700" stroke-width="1.2" stroke-dasharray="3 2"/>':'';garden(el,ok,el_vis+arrow+bee,'innerText ✓','#FFD700');}
  },
  {
    id:'ji19', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'addEventListener click',
    instruction:'Adicione um listener de <code>click</code> a um botão que exiba um <code>alert</code>',
    hint:'document.querySelector("button").addEventListener("click", () => alert("Clicou!"));',
    filename:'app.js', placeholder:'',
    validate: c => /addEventListener\s*\(\s*["']click["']/.test(c) && /alert/.test(c),
    scene(el,ok){const btn='<rect x="106" y="112" width="108" height="24" rx="12" fill="#5C3D7A" stroke="#a855f7" stroke-width="1.5"/><text x="160" y="127" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">click me</text>';const wave=ok?'<circle cx="160" cy="124" r="18" fill="none" stroke="#FFD700" stroke-width="1" opacity="0.5"><animate attributeName="r" values="18;32;18" dur="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values="0.5;0;0.5" dur="1.2s" repeatCount="indefinite"/></circle>':'';const bee=beeInSVG(ok?160:160,ok?90:80,{animate:ok,glow:ok});garden(el,ok,btn+wave+bee,'click ✓','#a855f7');}
  },
  {
    id:'ji20', trail:'js', difficulty:'init', difficultyLabel:'🌱 Iniciante',
    title:'localStorage',
    instruction:'Salve e recupere um valor: <code>localStorage.setItem("chave","valor")</code> e <code>localStorage.getItem("chave")</code>',
    hint:'localStorage.setItem("chave","valor"); const val = localStorage.getItem("chave"); console.log(val);',
    filename:'app.js', placeholder:'',
    validate: c => /localStorage\.setItem\s*\(/.test(c) && /localStorage\.getItem\s*\(/.test(c),
    scene(el,ok){const storage='<rect x="60" y="80" width="200" height="58" rx="6" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.2"/><text x="80" y="94" fill="#FFD700" font-size="7.5">localStorage</text><line x1="70" y1="98" x2="250" y2="98" stroke="#FFD700" stroke-width="0.5" opacity="0.3"/><text x="80" y="110" fill="#aaa" font-size="7">chave → valor</text><text x="80" y="122" fill="#aaa" font-size="7" opacity="0.7">getItem / setItem</text>';const bee=beeInSVG(ok?228:160,ok?80:75,{scale:0.65,animate:ok,glow:ok});garden(el,ok,storage+bee,'localStorage ✓','#FFD700');}
  },

  /* ========== JS — INTERMEDIÁRIO (20 níveis) ========== */
  {
    id:'jm01', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Promise básica',
    instruction:'Crie uma <code>new Promise</code> que resolva com o valor <code>"sucesso"</code> após 1 segundo',
    hint:'const p = new Promise(resolve => setTimeout(() => resolve("sucesso"), 1000)); p.then(v => console.log(v));',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+Promise\s*\(/.test(c) && /resolve\s*\(/.test(c) && /\.then\s*\(/.test(c),
    scene(el,ok){const chain='<rect x="44" y="76" width="80" height="18" rx="4" fill="rgba(92,61,122,0.3)" stroke="#a855f7" stroke-width="1"/><text x="84" y="88" text-anchor="middle" fill="#a855f7" font-size="7">new Promise</text><line x1="124" y1="85" x2="138" y2="85" stroke="#a855f7" stroke-width="1.2" stroke-dasharray="3 2"/><rect x="138" y="76" width="60" height="18" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1"/><text x="168" y="88" text-anchor="middle" fill="#FFD700" font-size="7">.then()</text><line x1="198" y1="85" x2="212" y2="85" stroke="#FFD700" stroke-width="1.2" stroke-dasharray="3 2"/><circle cx="222" cy="85" r="7" fill="#34d399" opacity="0.8"/>  ';const bee=beeInSVG(ok?222:84,ok?75:75,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?222:160,ok?108:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,chain+f+bee,'Promise ✓','#a855f7');}
  },
  {
    id:'jm02', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Async / Await',
    instruction:'Crie uma <code>async function buscar()</code> que use <code>await fetch("https://jsonplaceholder.typicode.com/todos/1")</code> e exiba o resultado',
    hint:'async function buscar() { const res = await fetch("https://jsonplaceholder.typicode.com/todos/1"); const data = await res.json(); console.log(data); } buscar();',
    filename:'app.js', placeholder:'',
    validate: c => /async\s+function/.test(c) && /await\s+fetch\s*\(/.test(c) && /await\s+\w+\.json\s*\(\)/.test(c),
    scene(el,ok){const stack='<rect x="52" y="70" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.2"/><text x="68" y="84" fill="#a855f7" font-size="7">async function buscar()</text><text x="76" y="97" fill="#FFD700" font-size="7">  const res = await fetch(url)</text><text x="76" y="109" fill="#aaa" font-size="7">  const data = await res.json()</text>';const bee=beeInSVG(ok?232:160,ok?75:75,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?232:160,ok?105:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,stack+f+bee,'async/await ✓','#a855f7');}
  },
  {
    id:'jm03', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Try / catch',
    instruction:'Envolva uma operação arriscada com <code>try { ... } catch (err) { console.error(err); }</code>',
    hint:'try { JSON.parse("inválido"); } catch (err) { console.error(err); }',
    filename:'app.js', placeholder:'',
    validate: c => /try\s*\{/.test(c) && /catch\s*\(\s*\w+\s*\)/.test(c) && /console\.error/.test(c),
    scene(el,ok){const trycatch='<rect x="52" y="68" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.2"/><text x="66" y="82" fill="#34d399" font-size="7">try {</text><text x="80" y="94" fill="#aaa" font-size="7">  operação arriscada</text><text x="66" y="106" fill="#ef4444" font-size="7">} catch (err) {</text><text x="80" y="118" fill="#aaa" font-size="7">  console.error(err)</text><text x="66" y="130" fill="#ef4444" font-size="7">}</text>';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?106:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,trycatch+f+bee,'try/catch ✓','#34d399');}
  },
  {
    id:'jm04', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Classe ES6',
    instruction:'Defina uma <code>class Animal</code> com <code>constructor(nome)</code> e um método <code>falar()</code>',
    hint:'class Animal { constructor(nome) { this.nome = nome; } falar() { console.log(`${this.nome} faz um som.`); } } new Animal("Abelha").falar();',
    filename:'app.js', placeholder:'',
    validate: c => /class\s+Animal/.test(c) && /constructor\s*\(\s*nome\s*\)/.test(c) && /falar\s*\(\s*\)/.test(c),
    scene(el,ok){const cls='<rect x="60" y="66" width="200" height="66" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="76" y="80" fill="#a855f7" font-size="8" font-weight="bold">class Animal</text><line x1="68" y1="84" x2="252" y2="84" stroke="#a855f7" stroke-width="0.5" opacity="0.4"/><text x="76" y="96" fill="#aaa" font-size="7">constructor(nome)</text><text x="76" y="108" fill="#aaa" font-size="7">falar() { ... }</text>';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?228:160,ok?106:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,cls+f+bee,'class ✓','#a855f7');}
  },
  {
    id:'jm05', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Herança com extends',
    instruction:'Crie <code>class Abelha extends Animal</code> com <code>super(nome)</code> e sobreponha <code>falar()</code>',
    hint:'class Abelha extends Animal { constructor(nome) { super(nome); } falar() { console.log(`${this.nome} zumbe!`); } }',
    filename:'app.js', placeholder:'',
    validate: c => /class\s+Abelha\s+extends\s+Animal/.test(c) && /super\s*\(/.test(c),
    scene(el,ok){const parent='<rect x="44" y="68" width="100" height="52" rx="4" fill="rgba(20,15,40,0.85)" stroke="#555" stroke-width="1"/><text x="94" y="82" text-anchor="middle" fill="#888" font-size="7.5">Animal</text>';const child=ok?'<rect x="176" y="68" width="100" height="52" rx="4" fill="rgba(92,61,122,0.25)" stroke="#a855f7" stroke-width="1.5"/><text x="226" y="82" text-anchor="middle" fill="#a855f7" font-size="7.5">Abelha</text><text x="226" y="95" text-anchor="middle" fill="#FFD700" font-size="7">extends</text>':'';const arrow=ok?'<line x1="144" y1="94" x2="176" y2="94" stroke="#a855f7" stroke-width="1.5" stroke-dasharray="4 2"/>':'';const bee=beeInSVG(ok?226:160,ok?100:80,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?226:160,ok?125:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,parent+child+arrow+f+bee,'extends ✓','#a855f7');}
  },
  {
    id:'jm06', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Módulo: export e import',
    instruction:'Exporte uma função com <code>export function somar(a,b)</code> e importe com <code>import { somar } from "./math.js"</code>',
    hint:'// math.js\nexport function somar(a,b){ return a+b; }\n// main.js\nimport { somar } from "./math.js";',
    filename:'app.js', placeholder:'',
    validate: c => /export\s+function\s+somar/.test(c) || /import\s*\{\s*somar\s*\}\s*from/.test(c),
    scene(el,ok){const ex='<rect x="44" y="70" width="100" height="48" rx="4" fill="rgba(255,215,0,0.07)" stroke="#FFD700" stroke-width="1.2"/><text x="94" y="86" text-anchor="middle" fill="#FFD700" font-size="7.5">export</text><text x="94" y="98" text-anchor="middle" fill="#aaa" font-size="7">function</text><text x="94" y="110" text-anchor="middle" fill="#aaa" font-size="7">somar(a,b)</text>';const imp=ok?'<rect x="176" y="70" width="100" height="48" rx="4" fill="rgba(92,61,122,0.25)" stroke="#a855f7" stroke-width="1.2"/><text x="226" y="86" text-anchor="middle" fill="#a855f7" font-size="7.5">import</text><text x="226" y="98" text-anchor="middle" fill="#aaa" font-size="7">{ somar }</text><text x="226" y="110" text-anchor="middle" fill="#888" font-size="6.5">from "./math.js"</text>':'';const arrow=ok?'<line x1="144" y1="94" x2="176" y2="94" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="5 3"/>':'';const bee=beeInSVG(ok?226:94,ok?60:65,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?226:94,ok?122:120,'#a855f7','#FFD700',ok?12:14,0.8);garden(el,ok,ex+imp+arrow+f+bee,'modules ✓','#FFD700');}
  },
  {
    id:'jm07', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Array reduce',
    instruction:'Use <code>.reduce()</code> para somar todos os números de um array',
    hint:'const soma = [1,2,3,4,5].reduce((acc, n) => acc + n, 0); console.log(soma);',
    filename:'app.js', placeholder:'',
    validate: c => /\.reduce\s*\(/.test(c) && /acc\s*\+/.test(c),
    scene(el,ok){const acc=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">Σ = 15</text>':'';const bees=[1,2,3,4,5].map((v,i)=>beeInSVG(44+i*56,ok?i===4?85:100:90,{scale:0.5,animate:i===4&&ok,glow:i===4&&ok})).join('');const label=ok?'<text x="160" y="130" text-anchor="middle" fill="#FFD700" font-size="7.5">.reduce(acc+n, 0)</text>':'';garden(el,ok,acc+bees+label,'reduce ✓','#FFD700');}
  },
  {
    id:'jm08', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Object.entries e map',
    instruction:'Use <code>Object.entries(obj)</code> para listar chaves e valores de um objeto',
    hint:'const obj = {a:1,b:2}; Object.entries(obj).forEach(([k,v]) => console.log(k,v));',
    filename:'app.js', placeholder:'',
    validate: c => /Object\.entries\s*\(/.test(c) && /forEach|map/.test(c),
    scene(el,ok){const obj='<rect x="46" y="72" width="100" height="54" rx="4" fill="rgba(20,15,40,0.85)" stroke="#555" stroke-width="1"/><text x="96" y="88" text-anchor="middle" fill="#aaa" font-size="7.5">{a:1, b:2}</text>';const entries=ok?'<rect x="170" y="72" width="110" height="54" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.2"/><text x="225" y="88" text-anchor="middle" fill="#FFD700" font-size="7.5">Object.entries</text><text x="225" y="102" text-anchor="middle" fill="#aaa" font-size="7">["a",1],["b",2]</text>':'';const arrow=ok?'<line x1="146" y1="99" x2="170" y2="99" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="4 2"/>':'';const bee=beeInSVG(ok?225:160,ok?61:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?225:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,obj+entries+arrow+f+bee,'Object.entries ✓','#FFD700');}
  },
  {
    id:'jm09', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Set para valores únicos',
    instruction:'Use <code>new Set([1,2,2,3,3])</code> para remover duplicatas e converta de volta para array',
    hint:'const unicos = [...new Set([1,2,2,3,3])]; console.log(unicos);',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+Set\s*\(/.test(c) && /\[\s*\.\.\.\s*new\s+Set|Array\.from\s*\(\s*new\s+Set/.test(c),
    scene(el,ok){const dupes=[44,88,88,132,176,176,220,264].map((x,i)=>beeInSVG(x,ok&&[88,132,176,220].some(d=>d===x)?115:95,{scale:0.5,animate:false,body:ok&&[88,176].includes(x)?'#333':'#FFD700',stripe:ok&&[88,176].includes(x)?'#1a1a1a':'#1a1a1a'})).join('');const label=ok?'<text x="160" y="63" text-anchor="middle" fill="#FFD700" font-size="7.5">new Set() — duplicatas removidas</text>':'';const f=flower(160,128,'#34d399','#FFD700',ok?8:14,0.8);garden(el,ok,label+f+dupes,'Set ✓','#34d399');}
  },
  {
    id:'jm10', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Map (estrutura)',
    instruction:'Crie um <code>new Map()</code>, adicione duas entradas com <code>.set()</code> e leia com <code>.get()</code>',
    hint:'const m = new Map(); m.set("a",1); m.set("b",2); console.log(m.get("a"));',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+Map\s*\(/.test(c) && /\.set\s*\(/.test(c) && /\.get\s*\(/.test(c),
    scene(el,ok){const map='<rect x="52" y="68" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.2"/><text x="68" y="82" fill="#a855f7" font-size="7.5">new Map()</text><line x1="60" y1="86" x2="260" y2="86" stroke="#a855f7" stroke-width="0.5" opacity="0.3"/><text x="68" y="98" fill="#aaa" font-size="7">.set("a", 1)</text><text x="68" y="110" fill="#aaa" font-size="7">.set("b", 2)</text><text x="68" y="122" fill="#FFD700" font-size="7">.get("a") → 1</text>';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?106:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,map+f+bee,'Map ✓','#a855f7');}
  },
  {
    id:'jm11', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Closure',
    instruction:'Crie um contador com closure: uma função que retorna outra função que incrementa e retorna o valor',
    hint:'function criarContador() { let n = 0; return () => ++n; } const c = criarContador(); console.log(c());',
    filename:'app.js', placeholder:'',
    validate: c => /function\s+\w+\s*\(\s*\)\s*\{[\s\S]*return\s+\(\)\s*=>/.test(c) || /function\s+\w+\s*\(\s*\)[\s\S]*return\s+function/.test(c),
    scene(el,ok){const closure='<rect x="52" y="66" width="140" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.2"/><text x="68" y="80" fill="#FFD700" font-size="7.5">function criarContador</text><rect x="64" y="86" width="116" height="40" rx="4" fill="rgba(255,215,0,0.06)" stroke="#FFD700" stroke-width="0.8" stroke-dasharray="3 2"/><text x="76" y="100" fill="#aaa" font-size="7">let n = 0</text><text x="76" y="112" fill="#FFD700" font-size="7">return () => ++n</text>';const bee=beeInSVG(ok?222:160,ok?95:80,{scale:0.65,animate:ok,glow:ok});const f=flower(ok?222:160,ok?120:120,'#FFD700','#ff9c00',ok?14:16,0.8);garden(el,ok,closure+f+bee,'closure ✓','#FFD700');}
  },
  {
    id:'jm12', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Event delegation',
    instruction:'Adicione um único listener no <code>ul</code> que detecte cliques em qualquer <code>li</code> filho usando <code>event.target</code>',
    hint:'document.querySelector("ul").addEventListener("click", e => { if(e.target.tagName==="LI") console.log(e.target.textContent); });',
    filename:'app.js', placeholder:'',
    validate: c => /addEventListener\s*\(\s*["']click["']/.test(c) && /event\.target|e\.target/.test(c),
    scene(el,ok){const list='<rect x="90" y="80" width="140" height="70" rx="4" fill="rgba(20,15,40,0.85)" stroke="#555" stroke-width="1"/>';const items=['Item 1','Item 2','Item 3'].map((t,i)=>`<rect x="98" y="${88+i*20}" width="124" height="16" rx="3" fill="${ok&&i===1?'rgba(255,215,0,0.15)':'rgba(255,255,255,0.03)'}" stroke="${ok&&i===1?'#FFD700':'#333'}" stroke-width="${ok&&i===1?1.2:0.5}"/><text x="160" y="${99+i*20}" text-anchor="middle" fill="${ok&&i===1?'#FFD700':'#888'}" font-size="7">${t}</text>`).join('');const bee=beeInSVG(ok?160:200,ok?80:75,{scale:0.65,animate:ok,glow:ok});garden(el,ok,list+items+bee,'delegation ✓','#FFD700');}
  },
  {
    id:'jm13', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Debounce manual',
    instruction:'Implemente um <code>debounce(fn, delay)</code> que execute <code>fn</code> apenas após o delay sem chamadas',
    hint:'function debounce(fn, delay) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); }; }',
    filename:'app.js', placeholder:'',
    validate: c => /function\s+debounce/.test(c) && /clearTimeout/.test(c) && /setTimeout/.test(c),
    scene(el,ok){const fn='<rect x="44" y="68" width="232" height="60" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.2"/><text x="60" y="82" fill="#FFD700" font-size="7.5">function debounce(fn, delay)</text><text x="68" y="95" fill="#aaa" font-size="7">clearTimeout(timer)</text><text x="68" y="107" fill="#aaa" font-size="7">timer = setTimeout(fn, delay)</text>';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,fn+f+bee,'debounce ✓','#FFD700');}
  },
  {
    id:'jm14', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Fetch com erro',
    instruction:'Faça um <code>fetch</code> e trate erros: se <code>!res.ok</code>, jogue um erro; use <code>.catch()</code>',
    hint:'fetch("/api").then(res => { if(!res.ok) throw new Error("Erro"); return res.json(); }).catch(err => console.error(err));',
    filename:'app.js', placeholder:'',
    validate: c => /fetch\s*\(/.test(c) && /!res\.ok|!response\.ok/.test(c) && /\.catch\s*\(/.test(c),
    scene(el,ok){const chain='<rect x="44" y="76" width="72" height="16" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1"/><text x="80" y="87" text-anchor="middle" fill="#FFD700" font-size="7">fetch(url)</text><line x1="116" y1="84" x2="128" y2="84" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2"/><rect x="128" y="76" width="60" height="16" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1"/><text x="158" y="87" text-anchor="middle" fill="#FFD700" font-size="7">.then()</text><line x1="188" y1="84" x2="200" y2="84" stroke="#ef4444" stroke-width="1" stroke-dasharray="3 2"/><rect x="200" y="76" width="72" height="16" rx="4" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="1"/><text x="236" y="87" text-anchor="middle" fill="#ef4444" font-size="7">.catch()</text>';const bee=beeInSVG(ok?80:160,ok?65:70,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?80:160,ok?104:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,chain+f+bee,'fetch+erro ✓','#34d399');}
  },
  {
    id:'jm15', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'JSON parse e stringify',
    instruction:'Converta um objeto para JSON string e de volta: <code>JSON.stringify</code> e <code>JSON.parse</code>',
    hint:'const obj = {a:1}; const str = JSON.stringify(obj); const back = JSON.parse(str); console.log(back);',
    filename:'app.js', placeholder:'',
    validate: c => /JSON\.stringify\s*\(/.test(c) && /JSON\.parse\s*\(/.test(c),
    scene(el,ok){const flow='<rect x="40" y="72" width="80" height="44" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.2"/><text x="80" y="88" text-anchor="middle" fill="#FFD700" font-size="7">{a:1}</text><text x="80" y="102" text-anchor="middle" fill="#888" font-size="7">Object</text>';const str=ok?'<rect x="136" y="72" width="80" height="44" rx="4" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="1.2"/><text x="176" y="88" text-anchor="middle" fill="#a855f7" font-size="7">"{\"a\":1}"</text><text x="176" y="102" text-anchor="middle" fill="#888" font-size="7">String</text>':'';const back=ok?'<rect x="232" y="72" width="68" height="44" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.2"/><text x="266" y="88" text-anchor="middle" fill="#FFD700" font-size="7">{a:1}</text><text x="266" y="102" text-anchor="middle" fill="#888" font-size="7">Object</text>':'';const a1=ok?'<line x1="120" y1="94" x2="136" y2="94" stroke="#a855f7" stroke-width="1.2" stroke-dasharray="3 2"/>':'';const a2=ok?'<line x1="216" y1="94" x2="232" y2="94" stroke="#FFD700" stroke-width="1.2" stroke-dasharray="3 2"/>':'';const bee=beeInSVG(ok?266:80,ok?60:65,{scale:0.55,animate:ok,glow:ok});const f=flower(ok?266:160,ok?108:120,'#a855f7','#FFD700',ok?10:16,0.8);garden(el,ok,flow+str+back+a1+a2+f+bee,'JSON ✓','#a855f7');}
  },
  {
    id:'jm16', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Optional chaining',
    instruction:'Use <code>?.</code> para acessar propriedades aninhadas sem erros: <code>user?.address?.city</code>',
    hint:'const user = { name: "Ana" }; console.log(user?.address?.city ?? "Cidade não informada");',
    filename:'app.js', placeholder:'',
    validate: c => /\?\.\w+\?\.\w+/.test(c),
    scene(el,ok){const chain=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="8">user?.address?.city</text><line x1="116" y1="70" x2="116" y2="82" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/><line x1="160" y1="70" x2="160" y2="82" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/><line x1="204" y1="70" x2="204" y2="82" stroke="#FFD700" stroke-width="1" stroke-dasharray="3 2" opacity="0.5"/>':'';const bee=beeInSVG(160,ok?95:80,{animate:ok,glow:ok});const f=flower(160,120,'#34d399','#FFD700',16,0.8);garden(el,ok,chain+f+bee,'?. ✓','#34d399');}
  },
  {
    id:'jm17', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Nullish coalescing',
    instruction:'Use <code>??</code> para fornecer um valor padrão: <code>const nome = input ?? "Anônimo"</code>',
    hint:'const input = null; const nome = input ?? "Anônimo"; console.log(nome);',
    filename:'app.js', placeholder:'',
    validate: c => /\?\?\s*["']/.test(c),
    scene(el,ok){const op=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="11" font-weight="bold">null ?? "Anônimo"</text><text x="160" y="76" text-anchor="middle" fill="#34d399" font-size="8">→ "Anônimo"</text>':'<text x="130" y="65" fill="#555" font-size="8">val ?? padrão</text>';const bee=beeInSVG(160,ok?95:80,{animate:ok,glow:ok});const f=flower(160,120,'#a855f7','#FFD700',16,0.8);garden(el,ok,op+f+bee,'?? ✓','#a855f7');}
  },
  {
    id:'jm18', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Symbol',
    instruction:'Crie dois <code>Symbol("id")</code> e mostre que são diferentes com <code>console.log(a === b)</code>',
    hint:'const a = Symbol("id"); const b = Symbol("id"); console.log(a === b);',
    filename:'app.js', placeholder:'',
    validate: c => /Symbol\s*\(\s*["']id["']\s*\)/.test(c) && /===/.test(c),
    scene(el,ok){const syms=ok?'<circle cx="110" cy="90" r="18" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.5"/><text x="110" y="95" text-anchor="middle" fill="#FFD700" font-size="8">Symbol</text><circle cx="210" cy="90" r="18" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="1.5"/><text x="210" y="95" text-anchor="middle" fill="#a855f7" font-size="8">Symbol</text><text x="160" y="77" text-anchor="middle" fill="#ef4444" font-size="9" font-weight="bold">≠</text>':'';const bee=beeInSVG(ok?160:160,ok?70:78,{scale:0.6,animate:ok,glow:ok});const f=flower(160,122,'#fbbf24','#FFD700',ok?10:16,0.8);garden(el,ok,syms+f+bee,'Symbol ✓','#FFD700');}
  },
  {
    id:'jm19', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Array flat e flatMap',
    instruction:'Use <code>.flat()</code> para nivelar um array aninhado: <code>[[1,2],[3,4]].flat()</code>',
    hint:'const arr = [[1,2],[3,4]]; console.log(arr.flat());',
    filename:'app.js', placeholder:'',
    validate: c => /\.flat\s*\(/.test(c),
    scene(el,ok){const nested=ok?'<rect x="40" y="76" width="110" height="36" rx="4" fill="rgba(92,61,122,0.2)" stroke="#a855f7" stroke-width="1"/><text x="95" y="91" text-anchor="middle" fill="#a855f7" font-size="7">[[1,2],[3,4]]</text>':'';const flat=ok?'<rect x="170" y="76" width="110" height="36" rx="4" fill="rgba(255,215,0,0.1)" stroke="#FFD700" stroke-width="1.5"/><text x="225" y="91" text-anchor="middle" fill="#FFD700" font-size="7">[1,2,3,4]</text><text x="225" y="103" text-anchor="middle" fill="#888" font-size="6.5">.flat()</text>':'';const arrow=ok?'<line x1="150" y1="94" x2="170" y2="94" stroke="#FFD700" stroke-width="1.5" stroke-dasharray="4 2"/>':'';const bee=beeInSVG(ok?225:160,ok?63:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?225:160,ok?110:120,'#34d399','#FFD700',ok?10:16,0.8);garden(el,ok,nested+flat+arrow+f+bee,'flat ✓','#34d399');}
  },
  {
    id:'jm20', trail:'js', difficulty:'mid', difficultyLabel:'⚡ Intermediário',
    title:'Object.freeze',
    instruction:'Use <code>Object.freeze()</code> para impedir mutações em um objeto de configuração',
    hint:'const config = Object.freeze({ env: "prod", debug: false }); config.env = "dev"; console.log(config.env);',
    filename:'app.js', placeholder:'',
    validate: c => /Object\.freeze\s*\(/.test(c),
    scene(el,ok){const frozen=ok?'<rect x="70" y="68" width="180" height="66" rx="6" fill="rgba(20,15,40,0.85)" stroke="#AEE0FF" stroke-width="2"/><text x="160" y="83" text-anchor="middle" fill="#AEE0FF" font-size="8" font-weight="bold">Object.freeze()</text><line x1="80" y1="88" x2="240" y2="88" stroke="#AEE0FF" stroke-width="0.5" opacity="0.3"/><text x="160" y="100" text-anchor="middle" fill="#aaa" font-size="7">{ env: "prod" }</text><text x="160" y="114" text-anchor="middle" fill="#ef4444" font-size="7">✗ mutação bloqueada</text>':'';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.6,animate:ok,glow:ok,wing:'#AEE0FF',wingOp:'0.95'});const f=flower(ok?228:160,ok?108:120,'#AEE0FF','#FFD700',ok?12:16,0.8);garden(el,ok,frozen+f+bee,'freeze ✓','#AEE0FF');}
  },

  /* ========== JS — AVANÇADO (20 níveis) ========== */
  {
    id:'ja01', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Generator function',
    instruction:'Crie um <code>function* contador()</code> que yielde 1, 2 e 3',
    hint:'function* contador() { yield 1; yield 2; yield 3; } const g = contador(); console.log(g.next().value);',
    filename:'app.js', placeholder:'',
    validate: c => /function\s*\*/.test(c) && /yield/.test(c),
    scene(el,ok){const gen='<rect x="52" y="66" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="68" y="80" fill="#a855f7" font-size="7.5">function* contador()</text><text x="76" y="94" fill="#FFD700" font-size="7">yield 1</text><text x="76" y="106" fill="#FFD700" font-size="7">yield 2</text><text x="76" y="118" fill="#FFD700" font-size="7">yield 3</text>';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,gen+f+bee,'generator ✓','#a855f7');}
  },
  {
    id:'ja02', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Proxy',
    instruction:'Crie um <code>new Proxy(obj, handler)</code> com trap <code>get</code> que logue cada propriedade acessada',
    hint:'const p = new Proxy({}, { get(t,k){ console.log("get",k); return t[k]; } }); p.nome;',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+Proxy\s*\(/.test(c) && /get\s*\(/.test(c),
    scene(el,ok){const proxy='<rect x="52" y="68" width="216" height="68" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="68" y="82" fill="#FFD700" font-size="7.5">new Proxy(obj, handler)</text><text x="76" y="96" fill="#aaa" font-size="7">get(target, key) {</text><text x="88" y="108" fill="#34d399" font-size="7">  console.log(key)</text><text x="76" y="120" fill="#aaa" font-size="7">}</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?106:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,proxy+f+bee,'Proxy ✓','#FFD700');}
  },
  {
    id:'ja03', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Reflect',
    instruction:'Use <code>Reflect.has(obj, "chave")</code> e <code>Reflect.ownKeys(obj)</code>',
    hint:'const obj = {a:1}; console.log(Reflect.has(obj,"a")); console.log(Reflect.ownKeys(obj));',
    filename:'app.js', placeholder:'',
    validate: c => /Reflect\.has\s*\(/.test(c) && /Reflect\.ownKeys\s*\(/.test(c),
    scene(el,ok){const ref='<rect x="52" y="70" width="216" height="62" rx="5" fill="rgba(20,15,40,0.85)" stroke="#34d399" stroke-width="1.2"/><text x="68" y="84" fill="#34d399" font-size="7.5">Reflect</text><text x="76" y="97" fill="#aaa" font-size="7">.has(obj, "a") → true</text><text x="76" y="110" fill="#aaa" font-size="7">.ownKeys(obj) → ["a"]</text>';const bee=beeInSVG(ok?228:160,ok?74:74,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,ref+f+bee,'Reflect ✓','#34d399');}
  },
  {
    id:'ja04', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'WeakMap e WeakRef',
    instruction:'Use <code>WeakMap</code> para armazenar metadados privados de um objeto sem impedir GC',
    hint:'const meta = new WeakMap(); const obj = {}; meta.set(obj, { criado: Date.now() }); console.log(meta.get(obj));',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+WeakMap\s*\(/.test(c) && /\.set\s*\(/.test(c),
    scene(el,ok){const wm='<rect x="52" y="68" width="216" height="68" rx="5" fill="rgba(20,15,40,0.85)" stroke="#AEE0FF" stroke-width="1.5"/><text x="68" y="82" fill="#AEE0FF" font-size="7.5">new WeakMap()</text><text x="76" y="96" fill="#aaa" font-size="7">.set(obj, { criado: now })</text><text x="76" y="108" fill="#aaa" font-size="7">.get(obj) → { criado: ... }</text><text x="68" y="122" fill="#555" font-size="6.5">sem impedir GC</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok,wing:'#AEE0FF',wingOp:'0.95'});const f=flower(ok?228:160,ok?106:120,'#AEE0FF','#FFD700',ok?12:16,0.8);garden(el,ok,wm+f+bee,'WeakMap ✓','#AEE0FF');}
  },
  {
    id:'ja05', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Iterador customizado',
    instruction:'Implemente o protocolo iterável: adicione <code>[Symbol.iterator]()</code> a um objeto que retorne next()',
    hint:'const range = { from:1, to:3, [Symbol.iterator]() { let i=this.from; return { next:()=>i<=this.to ? {value:i++,done:false} : {done:true} }; } }; console.log([...range]);',
    filename:'app.js', placeholder:'',
    validate: c => /\[Symbol\.iterator\]/.test(c) && /next\s*\(/.test(c),
    scene(el,ok){const iter='<rect x="52" y="66" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="68" y="80" fill="#FFD700" font-size="7.5">[Symbol.iterator]()</text><text x="76" y="94" fill="#aaa" font-size="7">next() → {value, done}</text><text x="76" y="108" fill="#34d399" font-size="7">[...range] → [1,2,3]</text>';const bee=beeInSVG(ok?228:160,ok?74:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,iter+f+bee,'iterator ✓','#FFD700');}
  },
  {
    id:'ja06', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Promise.allSettled',
    instruction:'Use <code>Promise.allSettled([])</code> para executar várias promises e tratar todos os resultados',
    hint:'Promise.allSettled([Promise.resolve(1), Promise.reject("erro")]).then(res => res.forEach(r => console.log(r.status)));',
    filename:'app.js', placeholder:'',
    validate: c => /Promise\.allSettled\s*\(/.test(c) && /\.then\s*\(/.test(c),
    scene(el,ok){const all='<rect x="52" y="68" width="216" height="68" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="68" y="82" fill="#a855f7" font-size="7.5">Promise.allSettled([])</text><text x="76" y="96" fill="#34d399" font-size="7">{ status: "fulfilled" }</text><text x="76" y="108" fill="#ef4444" font-size="7">{ status: "rejected" }</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,all+f+bee,'allSettled ✓','#a855f7');}
  },
  {
    id:'ja07', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'AbortController',
    instruction:'Use <code>AbortController</code> para cancelar um fetch após 2 segundos',
    hint:'const ctrl = new AbortController(); setTimeout(()=>ctrl.abort(), 2000); fetch("/api", {signal: ctrl.signal}).catch(e=>console.log("Cancelado",e.name));',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+AbortController\s*\(/.test(c) && /ctrl\.abort\s*\(\)|controller\.abort\s*\(/.test(c) && /signal/.test(c),
    scene(el,ok){const ctrl='<rect x="52" y="68" width="216" height="68" rx="5" fill="rgba(20,15,40,0.85)" stroke="#ef4444" stroke-width="1.5"/><text x="68" y="82" fill="#ef4444" font-size="7.5">new AbortController()</text><text x="76" y="96" fill="#aaa" font-size="7">fetch(url, { signal })</text><text x="76" y="110" fill="#ef4444" font-size="7">ctrl.abort() após 2s</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#ef4444','#FFD700',ok?12:16,0.8);garden(el,ok,ctrl+f+bee,'AbortController ✓','#ef4444');}
  },
  {
    id:'ja08', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Web Worker',
    instruction:'Crie um <code>new Worker("worker.js")</code>, envie mensagem com <code>postMessage</code> e receba com <code>onmessage</code>',
    hint:'const w = new Worker("worker.js"); w.postMessage({tarefa:"calcular"}); w.onmessage = e => console.log(e.data);',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+Worker\s*\(/.test(c) && /postMessage\s*\(/.test(c) && /onmessage/.test(c),
    scene(el,ok){const worker='<rect x="52" y="68" width="216" height="68" rx="5" fill="rgba(20,15,40,0.85)" stroke="#34d399" stroke-width="1.5"/><text x="68" y="82" fill="#34d399" font-size="7.5">new Worker("worker.js")</text><text x="76" y="96" fill="#aaa" font-size="7">.postMessage({ tarefa })</text><text x="76" y="110" fill="#aaa" font-size="7">.onmessage = e => ...</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,worker+f+bee,'Worker ✓','#34d399');}
  },
  {
    id:'ja09', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Async Generator',
    instruction:'Crie um <code>async function*</code> que yielde valores com delay usando <code>await</code>',
    hint:'async function* delay() { yield await new Promise(r=>setTimeout(()=>r(1),100)); yield await new Promise(r=>setTimeout(()=>r(2),100)); } (async()=>{ for await(const v of delay()) console.log(v); })();',
    filename:'app.js', placeholder:'',
    validate: c => /async\s+function\s*\*/.test(c) && /yield\s+await/.test(c),
    scene(el,ok){const ag='<rect x="52" y="66" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="68" y="80" fill="#a855f7" font-size="7.5">async function*</text><text x="76" y="94" fill="#FFD700" font-size="7">yield await promise1</text><text x="76" y="106" fill="#FFD700" font-size="7">yield await promise2</text><text x="76" y="118" fill="#aaa" font-size="7">for await (const v of ...)</text>';const bee=beeInSVG(ok?228:160,ok?74:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,ag+f+bee,'async gen ✓','#a855f7');}
  },
  {
    id:'ja10', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Memoização',
    instruction:'Implemente uma função <code>memoize(fn)</code> que cache resultados de chamadas anteriores',
    hint:'function memoize(fn) { const cache = new Map(); return (...args) => { const key = JSON.stringify(args); if(cache.has(key)) return cache.get(key); const r = fn(...args); cache.set(key,r); return r; }; }',
    filename:'app.js', placeholder:'',
    validate: c => /function\s+memoize/.test(c) && /cache/.test(c) && /Map\s*\(\s*\)/.test(c),
    scene(el,ok){const memo='<rect x="52" y="66" width="216" height="72" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="68" y="80" fill="#FFD700" font-size="7.5">function memoize(fn)</text><text x="76" y="94" fill="#aaa" font-size="7">const cache = new Map()</text><text x="76" y="106" fill="#aaa" font-size="7">if cache.has(key) return</text><text x="76" y="118" fill="#34d399" font-size="7">cache.set(key, result)</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,memo+f+bee,'memoize ✓','#FFD700');}
  },
  {
    id:'ja11', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Currying',
    instruction:'Implemente <code>curry(fn)</code> que permita chamadas parciais: <code>curry(add)(1)(2)</code>',
    hint:'const curry = fn => a => b => fn(a,b); const add = curry((a,b)=>a+b); console.log(add(1)(2));',
    filename:'app.js', placeholder:'',
    validate: c => /curry/.test(c) && /=>\s*\w+\s*=>/.test(c),
    scene(el,ok){const curry=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">curry(f)(1)(2)</text><text x="160" y="76" text-anchor="middle" fill="#34d399" font-size="8">→ 3</text>':'<text x="130" y="65" fill="#555" font-size="8">curry(a)(b)</text>';const bee=beeInSVG(160,ok?92:82,{animate:ok,glow:ok});const f=flower(160,120,'#fbbf24','#FFD700',16,0.8);garden(el,ok,curry+f+bee,'curry ✓','#FFD700');}
  },
  {
    id:'ja12', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Decorator pattern',
    instruction:'Implemente um decorator de log: uma função que envolve outra e loga chamadas antes/depois',
    hint:'function logDecorator(fn) { return function(...args) { console.log("antes"); const r = fn(...args); console.log("depois"); return r; }; }',
    filename:'app.js', placeholder:'',
    validate: c => /function\s+\w+Decorator|function\s+log/.test(c) && /console\.log\s*\(["']antes["']/.test(c),
    scene(el,ok){const dec='<rect x="52" y="66" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="68" y="80" fill="#FFD700" font-size="7.5">function logDecorator(fn)</text><text x="76" y="94" fill="#34d399" font-size="7">console.log("antes")</text><text x="76" y="106" fill="#aaa" font-size="7">const r = fn(...args)</text><text x="76" y="118" fill="#34d399" font-size="7">console.log("depois")</text>';const bee=beeInSVG(ok?228:160,ok?74:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,dec+f+bee,'decorator ✓','#FFD700');}
  },
  {
    id:'ja13', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Observer pattern',
    instruction:'Implemente um EventEmitter simples com <code>on(evento, cb)</code> e <code>emit(evento, data)</code>',
    hint:'class EventEmitter { constructor(){this.listeners={};} on(e,cb){(this.listeners[e]=[]).push(cb);}  emit(e,d){(this.listeners[e]||[]).forEach(cb=>cb(d));} }',
    filename:'app.js', placeholder:'',
    validate: c => /class\s+EventEmitter/.test(c) && /\bon\s*\(/.test(c) && /\bemit\s*\(/.test(c),
    scene(el,ok){const ee='<rect x="52" y="66" width="216" height="70" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="68" y="80" fill="#a855f7" font-size="7.5">class EventEmitter</text><text x="76" y="94" fill="#aaa" font-size="7">.on(evento, callback)</text><text x="76" y="106" fill="#FFD700" font-size="7">.emit(evento, data)</text>';const bee=beeInSVG(ok?228:160,ok?74:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,ee+f+bee,'EventEmitter ✓','#a855f7');}
  },
  {
    id:'ja14', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Pipe de funções',
    instruction:'Implemente <code>pipe(...fns)</code> que aplica funções em sequência: <code>pipe(f,g,h)(x)</code>',
    hint:'const pipe = (...fns) => x => fns.reduce((v,f)=>f(v),x); const result = pipe(x=>x+1, x=>x*2)(3); console.log(result);',
    filename:'app.js', placeholder:'',
    validate: c => /const\s+pipe\s*=/.test(c) && /reduce/.test(c),
    scene(el,ok){const pipe=ok?'<text x="160" y="62" text-anchor="middle" fill="#FFD700" font-size="9" font-weight="bold">pipe(f, g, h)(x)</text><text x="160" y="76" text-anchor="middle" fill="#34d399" font-size="8">h(g(f(x)))</text>':'<text x="120" y="65" fill="#555" font-size="8">pipe(...fns)</text>';const bee=beeInSVG(160,ok?92:82,{animate:ok,glow:ok});const f=flower(160,120,'#34d399','#FFD700',16,0.8);garden(el,ok,pipe+f+bee,'pipe ✓','#34d399');}
  },
  {
    id:'ja15', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Imutabilidade com structuredClone',
    instruction:'Use <code>structuredClone(obj)</code> para clonar profundamente um objeto sem mutações',
    hint:'const original = { a: { b: 1 } }; const clone = structuredClone(original); clone.a.b = 99; console.log(original.a.b);',
    filename:'app.js', placeholder:'',
    validate: c => /structuredClone\s*\(/.test(c),
    scene(el,ok){const clone='<rect x="52" y="66" width="100" height="52" rx="4" fill="rgba(255,215,0,0.08)" stroke="#FFD700" stroke-width="1.2"/><text x="102" y="86" text-anchor="middle" fill="#FFD700" font-size="7">original</text><text x="102" y="100" text-anchor="middle" fill="#aaa" font-size="6.5">{a:{b:1}}</text>';const deep=ok?'<rect x="168" y="66" width="100" height="52" rx="4" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="1.2"/><text x="218" y="86" text-anchor="middle" fill="#34d399" font-size="7">structuredClone</text><text x="218" y="100" text-anchor="middle" fill="#aaa" font-size="6.5">{a:{b:99}}</text><line x1="152" y1="92" x2="168" y2="92" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4 2"/>':'';const bee=beeInSVG(ok?218:102,ok?62:62,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?218:160,ok?108:120,'#34d399','#FFD700',ok?10:16,0.8);garden(el,ok,clone+deep+f+bee,'structuredClone ✓','#34d399');}
  },
  {
    id:'ja16', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Intl.DateTimeFormat',
    instruction:'Formate uma data em pt-BR usando <code>new Intl.DateTimeFormat("pt-BR")</code>',
    hint:'const d = new Intl.DateTimeFormat("pt-BR").format(new Date()); console.log(d);',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+Intl\.DateTimeFormat\s*\(\s*["']pt-BR["']/.test(c),
    scene(el,ok){const cal=ok?'<rect x="90" y="68" width="140" height="66" rx="6" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="160" y="84" text-anchor="middle" fill="#FFD700" font-size="8" font-weight="bold">Intl.DateTimeFormat</text><text x="160" y="100" text-anchor="middle" fill="#aaa" font-size="8">"pt-BR"</text><text x="160" y="116" text-anchor="middle" fill="#34d399" font-size="7.5">03/06/2025</text>':'';const bee=beeInSVG(ok?228:160,ok?75:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,cal+f+bee,'Intl ✓','#FFD700');}
  },
  {
    id:'ja17', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Regex avançada com grupos',
    instruction:'Use uma regex com grupo nomeado para extrair o domínio de um email: <code>/(?<user>.+)@(?<domain>.+)/</code>',
    hint:'const m = "dev@abelha.com".match(/(?<user>.+)@(?<domain>.+)/); console.log(m.groups.domain);',
    filename:'app.js', placeholder:'',
    validate: c => /\(\?<\w+>/.test(c) && /groups\.\w+/.test(c),
    scene(el,ok){const rx=ok?'<rect x="52" y="68" width="216" height="64" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="68" y="82" fill="#a855f7" font-size="7.5">/(?&lt;user&gt;.+)@(?&lt;domain&gt;.+)/</text><text x="76" y="96" fill="#aaa" font-size="7">"dev@abelha.com"</text><text x="76" y="110" fill="#FFD700" font-size="7">groups.domain → "abelha.com"</text>':'';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,rx+f+bee,'regex groups ✓','#a855f7');}
  },
  {
    id:'ja18', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Performance.now',
    instruction:'Meça o tempo de execução de uma função usando <code>performance.now()</code>',
    hint:'const t0 = performance.now(); for(let i=0;i<1e6;i++){} const t1 = performance.now(); console.log(t1-t0,"ms");',
    filename:'app.js', placeholder:'',
    validate: c => /performance\.now\s*\(\s*\)/.test(c) && (c.match(/performance\.now/g)||[]).length >= 2,
    scene(el,ok){const perf=ok?'<rect x="52" y="68" width="216" height="64" rx="5" fill="rgba(20,15,40,0.85)" stroke="#34d399" stroke-width="1.5"/><text x="68" y="82" fill="#34d399" font-size="7.5">performance.now()</text><text x="76" y="96" fill="#aaa" font-size="7">t0 = antes da operação</text><text x="76" y="110" fill="#FFD700" font-size="7">t1 - t0 = 1.24ms</text>':'';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#34d399','#FFD700',ok?12:16,0.8);garden(el,ok,perf+f+bee,'performance ✓','#34d399');}
  },
  {
    id:'ja19', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Broadcast Channel',
    instruction:'Use <code>new BroadcastChannel("canal")</code> para enviar e receber mensagens entre abas',
    hint:'const ch = new BroadcastChannel("canal"); ch.postMessage("Olá abas!"); ch.onmessage = e => console.log(e.data);',
    filename:'app.js', placeholder:'',
    validate: c => /new\s+BroadcastChannel\s*\(/.test(c) && /postMessage\s*\(/.test(c),
    scene(el,ok){const bc='<rect x="52" y="68" width="216" height="68" rx="5" fill="rgba(20,15,40,0.85)" stroke="#FFD700" stroke-width="1.5"/><text x="68" y="82" fill="#FFD700" font-size="7.5">new BroadcastChannel</text><text x="76" y="96" fill="#aaa" font-size="7">.postMessage("Olá abas!")</text><text x="76" y="110" fill="#aaa" font-size="7">.onmessage = e => ...</text>';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#FFD700','#ff9c00',ok?12:16,0.8);garden(el,ok,bc+f+bee,'BroadcastChannel ✓','#FFD700');}
  },
  {
    id:'ja20', trail:'js', difficulty:'adv', difficultyLabel:'🔥 Avançado',
    title:'Temporal API (proposta)',
    instruction:'Use <code>Temporal.Now.plainDateISO()</code> para obter a data atual no formato ISO (sem fuso)',
    hint:'const hoje = Temporal.Now.plainDateISO(); console.log(hoje.toString());',
    filename:'app.js', placeholder:'',
    validate: c => /Temporal\.Now\.plainDateISO\s*\(/.test(c) && /toString\s*\(\s*\)/.test(c),
    scene(el,ok){const temporal=ok?'<rect x="52" y="68" width="216" height="64" rx="5" fill="rgba(20,15,40,0.85)" stroke="#a855f7" stroke-width="1.5"/><text x="68" y="82" fill="#a855f7" font-size="7.5">Temporal API</text><text x="76" y="96" fill="#aaa" font-size="7">.Now.plainDateISO()</text><text x="76" y="110" fill="#FFD700" font-size="7">→ 2025-06-03</text>':'';const bee=beeInSVG(ok?228:160,ok?73:75,{scale:0.6,animate:ok,glow:ok});const f=flower(ok?228:160,ok?108:120,'#a855f7','#FFD700',ok?12:16,0.8);garden(el,ok,temporal+f+bee,'Temporal ✓','#a855f7');}
  },
]; // fim do array LEVELS

/* === SELETORES DO DOM === */
function getEl(id) {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Elemento #${id} não encontrado.`);
  return el;
}

const screens = {
  welcome: getEl('screen-welcome'),
  select:  getEl('screen-select'),
  game:    getEl('screen-game'),
};

const ui = {
  btnStart:        getEl('btn-start'),
  btnBackWelcome:  getEl('btn-back-welcome'),
  btnBackSelect:   getEl('btn-back-select'),
  btnRun:          getEl('btn-run'),
  btnPrev:         getEl('btn-prev'),
  btnNext:         getEl('btn-next'),
  btnHint:         getEl('btn-hint'),
  btnModalTrails:  getEl('btn-modal-trails'),
  btnModalRestart: getEl('btn-modal-restart'),
  codeEditor:      getEl('code-editor'),
  editorLines:     getEl('editor-lines'),
  editorFilename:  getEl('editor-filename'),
  gameInstruction: getEl('game-instruction'),
  gameFeedback:    getEl('game-feedback'),
  gameScene:       getEl('game-scene'),
  gameTrailBadge:  getEl('game-trail-badge'),
  gameLevelCounter:getEl('game-level-counter'),
  gameDots:        getEl('game-dots'),
  sceneHint:       getEl('scene-hint'),
  modalComplete:   getEl('modal-complete'),
  modalText:       getEl('modal-text'),
  welcomeHint:     getEl('welcome-progress-hint'),
  htmlProgressBar: getEl('html-progress-bar'),
  htmlProgressText:getEl('html-progress-text'),
  cssProgressBar:  getEl('css-progress-bar'),
  cssProgressText: getEl('css-progress-text'),
  jsProgressBar:   getEl('js-progress-bar'),
  jsProgressText:  getEl('js-progress-text'),
};

/* === PERSISTÊNCIA === */
const STORAGE_KEY = 'bee-garden-code-v2';

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      appState.progress = { html: [], css: [], js: [], ...parsed };
    }
  } catch (err) {
    console.warn('Erro ao carregar progresso:', err);
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.progress));
  } catch (err) {
    console.warn('Erro ao salvar progresso:', err);
  }
}

/* === NAVEGAÇÃO === */
function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => { el.hidden = key !== name; });
  appState.screen = name;
}

/* === PROGRESSO === */
const TOTAL_PER_TRAIL = 60;

function refreshProgressUI() {
  ['html','css','js'].forEach(trail => {
    const done = appState.progress[trail].length;
    const pct  = Math.round((done / TOTAL_PER_TRAIL) * 100);
    ui[`${trail}ProgressBar`].style.width  = `${pct}%`;
    ui[`${trail}ProgressText`].textContent = `${done} / ${TOTAL_PER_TRAIL}`;
  });
  const totalDone = ['html','css','js'].reduce((acc,t) => acc + appState.progress[t].length, 0);
  if (totalDone > 0) {
    ui.welcomeHint.textContent = `Você já completou ${totalDone} / 180 níveis.`;
  }
}

/* === JOGO === */
function getCurrentTrailLevels() {
  return LEVELS.filter(lvl => lvl.trail === appState.currentTrail);
}
function getCurrentLevel() {
  return getCurrentTrailLevels()[appState.currentLevelIndex];
}

function loadCurrentLevel() {
  const levels  = getCurrentTrailLevels();
  const level   = getCurrentLevel();
  const index   = appState.currentLevelIndex;
  const trailId = appState.currentTrail;

  ui.gameTrailBadge.textContent   = trailId.toUpperCase();
  ui.gameTrailBadge.className     = `game__trail-badge game__trail-badge--${trailId}`;
  ui.gameLevelCounter.textContent = `Nível ${index + 1} / ${levels.length} — ${level.difficultyLabel}`;
  ui.gameInstruction.innerHTML    = level.instruction;
  ui.editorFilename.textContent   = level.filename;
  ui.codeEditor.value             = level.placeholder || '';
  updateEditorLines();
  hideFeedback();
  ui.sceneHint.hidden    = true;
  ui.sceneHint.textContent = '';
  level.scene(ui.gameScene, false);
  renderDots(levels, index);
  ui.btnPrev.disabled = index === 0;
  ui.btnNext.disabled = index === levels.length - 1;
}

function updateEditorLines() {
  const lines = ui.codeEditor.value.split('\n').length;
  ui.editorLines.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
}

function renderDots(levels, activeIndex) {
  ui.gameDots.innerHTML = '';
  levels.forEach((lvl, i) => {
    const dot = document.createElement('button');
    dot.className   = 'game__dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Nível ${i + 1}`);
    const isDone   = appState.progress[appState.currentTrail].includes(lvl.id);
    const isActive = i === activeIndex;
    if (isActive)    dot.classList.add('game__dot--active');
    else if (isDone) dot.classList.add('game__dot--done');
    dot.addEventListener('click', () => { appState.currentLevelIndex = i; loadCurrentLevel(); });
    ui.gameDots.appendChild(dot);
  });
}

function showFeedback(type, message) {
  ui.gameFeedback.hidden    = false;
  ui.gameFeedback.className = `game__feedback game__feedback--${type}`;
  ui.gameFeedback.textContent = message;
}
function hideFeedback() {
  ui.gameFeedback.hidden = true;
  ui.gameFeedback.textContent = '';
}

function runCode() {
  const level = getCurrentLevel();
  const code  = ui.codeEditor.value.trim();
  if (!code) { showFeedback('error', '✗ Escreva algum código antes de executar.'); return; }
  const isCorrect = level.validate(code);
  level.scene(ui.gameScene, isCorrect);
  if (isCorrect) {
    markLevelDone(level.id);
    showFeedback('success', '✓ Correto! A abelha chegou até a flor! 🌸');
    renderDots(getCurrentTrailLevels(), appState.currentLevelIndex);
    // Destaca botão Próximo para guiar o usuário
    const levels = getCurrentTrailLevels();
    const isLastLevel = appState.currentLevelIndex === levels.length - 1;
    if (isLastLevel) {
      ui.btnNext.disabled = true;
      setTimeout(showCompletionModal, 1200);
    } else {
      ui.btnNext.disabled = false;
      ui.btnNext.classList.add('btn--pulse');
    }
  } else {
    showFeedback('error', '✗ Ainda não está certo. Revise seu código e tente novamente!');
    ui.btnNext.classList.remove('btn--pulse');
  }
}

function markLevelDone(levelId) {
  const trail = appState.currentTrail;
  if (!appState.progress[trail].includes(levelId)) {
    appState.progress[trail].push(levelId);
    saveProgress();
  }
}

function showCompletionModal() {
  const names = { html:'HTML', css:'CSS', js:'JavaScript' };
  ui.modalText.textContent = `Você completou todos os 60 níveis da trilha ${names[appState.currentTrail]}! 🎉 Continue explorando as outras trilhas.`;
  ui.modalComplete.hidden = false;
}
function hideCompletionModal() {
  ui.modalComplete.hidden = true;
}

function startTrail(trail) {
  appState.currentTrail      = trail;
  appState.currentLevelIndex = 0;
  showScreen('game');
  loadCurrentLevel();
}

/* === EVENT LISTENERS === */
ui.btnStart.addEventListener('click', () => { showScreen('select'); refreshProgressUI(); });
ui.btnBackWelcome.addEventListener('click', () => showScreen('welcome'));
document.querySelectorAll('.trail-option').forEach(card => {
  const handler = () => { const t = card.dataset.trail; if (t) startTrail(t); };
  card.addEventListener('click', handler);
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); } });
});
ui.btnBackSelect.addEventListener('click', () => { showScreen('select'); refreshProgressUI(); });
ui.btnRun.addEventListener('click', runCode);
ui.codeEditor.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runCode(); } });
ui.codeEditor.addEventListener('input', () => { updateEditorLines(); hideFeedback(); });
ui.btnHint.addEventListener('click', () => { const l = getCurrentLevel(); ui.sceneHint.hidden = false; ui.sceneHint.textContent = `💡 ${l.hint}`; });
ui.btnPrev.addEventListener('click', () => { if (appState.currentLevelIndex > 0) { appState.currentLevelIndex -= 1; loadCurrentLevel(); } ui.btnNext.classList.remove('btn--pulse'); });
ui.btnNext.addEventListener('click', () => { const lvls = getCurrentTrailLevels(); if (appState.currentLevelIndex < lvls.length - 1) { appState.currentLevelIndex += 1; loadCurrentLevel(); } ui.btnNext.classList.remove('btn--pulse'); });
ui.btnModalTrails.addEventListener('click', () => { hideCompletionModal(); showScreen('select'); refreshProgressUI(); });
ui.btnModalRestart.addEventListener('click', () => { hideCompletionModal(); appState.currentLevelIndex = 0; loadCurrentLevel(); });

/* === INIT === */
function init() {
  loadProgress();
  refreshProgressUI();
  showScreen('welcome');
}

init();
