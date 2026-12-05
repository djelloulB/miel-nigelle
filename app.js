/* ═══════════════════════════════════════════════════════════════
   MIELS ET NIGELLE — La Ruche Ouverte · interactions
   ═══════════════════════════════════════════════════════════════ */
'use strict';
document.documentElement.classList.add('js');

const STATIC = new URLSearchParams(location.search).has('static');
if (STATIC) document.documentElement.classList.add('no-motion');
const REDUCED = STATIC || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const euro = n => n.toFixed(2).replace('.', ',') + ' €';

/* ── catalogue de démonstration ─────────────────────────────── */
const PRODUCTS = {
  'miel-immunite':         { name: 'Miel Immunité',                fmt: '250 g · lot n°12',          price: 26.90 },
  'miel-nigelle-moringa':  { name: 'Miel Nigelle Moringa',         fmt: '200 g · infusion 40 j',     price: 24.90 },
  'miel-nigelle-sidr':     { name: 'Miel Nigelle Sidr',            fmt: '250 g · jujubier',          price: 34.90 },
  'miel-eucalyptus':       { name: 'Miel Eucalyptus',              fmt: '250 g · voies respiratoires', price: 22.90 },
  'miel-thym':             { name: 'Miel de Thym',                 fmt: '250 g · garrigue',          price: 18.90 },
  'miel-thym-2':           { name: 'Miel de thym',                 fmt: '250 g · ambré',             price: 18.90 },
  'miel-7-guerisons':      { name: 'Miel des 7 guérisons',         fmt: '250 g · infusion 40 j',     price: 28.90 },
  'miel-citron-gingembre': { name: 'Miel Citron Gingembre Coco',   fmt: '250 g · zestes infusés',    price: 19.90 },
  'miel-nigelle-gingembre':{ name: 'Miel Nigelle Gingembre',       fmt: '250 g · infusion 40 j',     price: 23.90 },
  'prep-colon':            { name: 'Préparation Côlon',            fmt: '200 g · lot n°09',          price: 24.90 },
  'huile-nigelle':         { name: "Huile de Nigelle d'Éthiopie",  fmt: '100 ml · 1re pression',     price: 21.90 },
  'shilajit':              { name: 'Shilajit',                     fmt: '60 gélules · Himalaya',     price: 29.90 },
  'huile-figue':           { name: 'Huile de Figue de Barbarie',   fmt: '30 ml · soin visage',       price: 39.90 },
  'miel-prairie':          { name: 'Miel de prairie',              fmt: '200 g · France',            price: 9.90 },
  'miel-blanc-kirghizstan':{ name: 'Miel blanc du Kirghizstan',    fmt: '250 g · crémeux',           price: 27.90 },
  'miel-mangue':           { name: 'Miel mangue',                  fmt: '250 g · fruitier',          price: 21.90 },
  'miel-sidr-1000':        { name: 'Miel de Sidr « jujubier »',    fmt: '1000 g · lot n°07',         price: 59.90 },
  'gelules-nigelle':       { name: 'Gélules de Nigelle',           fmt: '60 gélules · poudre pure',  price: 16.90 },
  'costus':                { name: 'Costus Indien',                fmt: '60 gélules',                price: 18.90 },
  'moringa-gelules':       { name: 'Moringa',                      fmt: '60 gélules',                price: 14.90 }
};

/* ═══ vignettes produit ═══ */
/* Tant que les photos ne sont pas toutes fournies, une vignette sans fichier
   affiche la marque de la maison plutôt qu'un carré vide. */
document.querySelectorAll('.pthumb img').forEach(img => {
  const wrap = img.parentElement;
  const manque = () => wrap.classList.add('pthumb--vide');
  if (img.complete) {
    if (img.naturalWidth === 0) manque();
  } else {
    img.addEventListener('error', manque, { once: true });
  }
});

/* ═══ toast ═══ */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

/* ═══ panier ═══ */
const cart = new Map(); // pid -> qty
const FREE_SHIP = 79;
const cartEl      = document.getElementById('cart');
const overlayEl   = document.getElementById('cart-overlay');
const itemsEl     = document.getElementById('cart-items');
const emptyEl     = document.getElementById('cart-empty');
const footEl      = document.getElementById('cart-foot');
const countEl     = document.getElementById('cart-count');
const totalEl     = document.getElementById('cart-total');
const shipLabel   = document.getElementById('ship-label');
const shipFill    = document.getElementById('ship-fill');

function cartTotal() {
  let t = 0;
  cart.forEach((q, pid) => { t += PRODUCTS[pid].price * q; });
  return t;
}

function renderCart() {
  const n = [...cart.values()].reduce((a, b) => a + b, 0);
  countEl.textContent = n;
  itemsEl.innerHTML = '';
  cart.forEach((qty, pid) => {
    const p = PRODUCTS[pid];
    const li = document.createElement('li');
    li.innerHTML =
      `<div class="ci-name"><b>${p.name}</b><small>${p.fmt}</small><br>` +
      `<button class="ci-rm" data-rm="${pid}">retirer</button></div>` +
      `<div class="ci-qty">` +
      `<button data-dec="${pid}" aria-label="Une unité de moins pour ${p.name}">−</button>` +
      `<span>${qty}</span>` +
      `<button data-inc="${pid}" aria-label="Une unité de plus pour ${p.name}">+</button>` +
      `</div><span class="ci-price">${euro(p.price * qty)}</span>`;
    itemsEl.appendChild(li);
  });
  const has = cart.size > 0;
  emptyEl.hidden = has;
  footEl.hidden = !has;
  const total = cartTotal();
  totalEl.textContent = euro(total);
  const rest = Math.max(0, FREE_SHIP - total);
  shipLabel.innerHTML = rest > 0
    ? `Plus que <b>${euro(rest)}</b> pour la livraison offerte`
    : `<b>Livraison offerte</b> — le cadre est assez rempli`;
  shipFill.style.width = Math.min(100, (total / FREE_SHIP) * 100) + '%';
}

let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  renderCart();
  cartEl.hidden = false;
  overlayEl.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('cart-close').focus();
}
function closeCart() {
  cartEl.hidden = true;
  overlayEl.hidden = true;
  document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}

document.getElementById('cart-open').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
overlayEl.addEventListener('click', closeCart);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !cartEl.hidden) closeCart();
  // piège à focus simple dans le tiroir
  if (e.key === 'Tab' && !cartEl.hidden) {
    const focusables = cartEl.querySelectorAll('button, [href], input');
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  }
});

function addToCart(pid, silent) {
  if (!PRODUCTS[pid]) return;
  cart.set(pid, (cart.get(pid) || 0) + 1);
  renderCart();
  if (!silent) showToast(PRODUCTS[pid].name + ' — dans votre cadre !');
}

document.addEventListener('click', e => {
  const add = e.target.closest('.add');
  if (add) { addToCart(add.dataset.pid); return; }
  const rm = e.target.closest('[data-rm]');
  if (rm) { cart.delete(rm.dataset.rm); renderCart(); return; }
  const inc = e.target.closest('[data-inc]');
  if (inc) { addToCart(inc.dataset.inc, true); return; }
  const dec = e.target.closest('[data-dec]');
  if (dec) {
    const pid = dec.dataset.dec;
    const q = (cart.get(pid) || 0) - 1;
    if (q <= 0) cart.delete(pid); else cart.set(pid, q);
    renderCart();
  }
});

document.getElementById('cart-order').addEventListener('click', () => {
  closeCart();
  showToast('Maquette — commande non envoyée, la ruche vous remercie !');
});

/* ═══ la ruche du hero ═══ */
const FRAMES = {
  immunite:    { label: 'Immunité',    pids: ['miel-immunite', 'miel-nigelle-moringa', 'miel-nigelle-sidr'] },
  respiration: { label: 'Respiration', pids: ['miel-eucalyptus', 'miel-thym', 'miel-7-guerisons'] },
  digestion:   { label: 'Digestion',   pids: ['miel-citron-gingembre', 'miel-nigelle-gingembre'] }
};
const hiveFrames = document.querySelectorAll('.hframe');
const chipsFrame = document.getElementById('chips-frame');
const chipRow    = document.getElementById('chip-row');

function liftFrame(key) {
  hiveFrames.forEach(f => f.classList.toggle('lifted', f.dataset.frame === key));
  const frame = FRAMES[key];
  chipsFrame.textContent = frame.label;
  chipRow.innerHTML = '';
  frame.pids.forEach((pid, i) => {
    const p = PRODUCTS[pid];
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.style.animationDelay = (i * 70) + 'ms';
    chip.innerHTML = `${p.name} <b>${euro(p.price)}</b>`;
    chipRow.appendChild(chip);
  });
}
hiveFrames.forEach(f => {
  f.addEventListener('pointerenter', () => liftFrame(f.dataset.frame));
  f.addEventListener('focus', () => liftFrame(f.dataset.frame));
  f.addEventListener('click', () => { liftFrame(f.dataset.frame); document.getElementById('cadres').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }); });
  f.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.click(); }
  });
});
liftFrame('respiration');

/* ═══ le diagnostic ═══ */
const diagLines   = document.getElementById('diag-lines');
const diagChoices = document.getElementById('diag-choices');
const diagState   = {};

const DIAG_Q = {
  besoin: 'Quel cadre cherchez-vous ?',
  forme:  'Sous quelle forme le préférez-vous ?'
};
const DIAG_LABEL = {
  immunite: "l'immunité", respiration: 'la respiration', digestion: 'la digestion', energie: "l'énergie",
  miel: 'un miel', huile: 'une huile', gelules: 'des gélules'
};
const DIAG_RESULT = {
  'immunite+miel':     'miel-immunite',
  'immunite+huile':    'huile-nigelle',
  'immunite+gelules':  'gelules-nigelle',
  'respiration+miel':  'miel-eucalyptus',
  'respiration+huile': 'huile-nigelle',
  'respiration+gelules': 'gelules-nigelle',
  'digestion+miel':    'miel-citron-gingembre',
  'digestion+huile':   'huile-nigelle',
  'digestion+gelules': 'costus',
  'energie+miel':      'miel-nigelle-gingembre',
  'energie+huile':     'huile-nigelle',
  'energie+gelules':   'shilajit'
};
const DIAG_NOTE = {
  'immunite+miel':     'infusion 40 j · lot n°12',
  'respiration+miel':  'doux pour la gorge',
  'digestion+miel':    'après les repas',
  'energie+miel':      'le matin, à la cuillère',
  'energie+gelules':   '60 gélules · Himalaya'
};

function typeLine(text, cls, done) {
  const p = document.createElement('p');
  p.className = cls;
  diagLines.appendChild(p);
  if (REDUCED) { p.textContent = text; if (done) done(); return; }
  p.classList.add('cursor');
  let i = 0;
  const tick = setInterval(() => {
    p.textContent = text.slice(0, ++i);
    if (i >= text.length) {
      clearInterval(tick);
      p.classList.remove('cursor');
      if (done) done();
    }
  }, 22);
}

function diagAsk(q) {
  diagChoices.innerHTML = '';
  typeLine(DIAG_Q[q], 'q', () => {
    if (q === 'besoin') {
      renderChoices('besoin', ['immunite', 'respiration', 'digestion', 'energie']);
    } else {
      renderChoices('forme', ['miel', 'huile', 'gelules']);
    }
  });
}

function renderChoices(q, values) {
  diagChoices.innerHTML = '';
  values.forEach(v => {
    const b = document.createElement('button');
    b.className = 'choice';
    b.dataset.q = q;
    b.dataset.v = v;
    b.textContent = q === 'besoin'
      ? { immunite: "L'immunité", respiration: 'La respiration', digestion: 'La digestion', energie: "L'énergie" }[v]
      : { miel: 'Un miel', huile: 'Une huile', gelules: 'Des gélules' }[v];
    diagChoices.appendChild(b);
  });
}

diagChoices.addEventListener('click', e => {
  const b = e.target.closest('.choice');
  if (!b) return;
  diagState[b.dataset.q] = b.dataset.v;
  diagChoices.innerHTML = '';
  typeLine(DIAG_LABEL[b.dataset.v], 'a', () => {
    if (b.dataset.q === 'besoin') diagAsk('forme');
    else diagResult();
  });
});

function diagResult() {
  const pid = DIAG_RESULT[diagState.besoin + '+' + diagState.forme];
  const p = PRODUCTS[pid];
  typeLine('cadre trouvé — je sors le pot.', 'q', () => {
    const card = document.createElement('div');
    card.className = 'diag-result';
    card.innerHTML =
      `<div class="r-name"><small>Le cadre vous propose</small><b>${p.name}</b>` +
      `<p class="r-note">${DIAG_NOTE[diagState.besoin + '+' + diagState.forme] || p.fmt}</p></div>` +
      `<span class="price">${euro(p.price)}</span>` +
      `<button class="btn add" data-pid="${pid}">Ajouter au panier</button>`;
    diagLines.appendChild(card);
    const restart = document.createElement('button');
    restart.className = 'diag-restart';
    restart.textContent = 'Recommencer le diagnostic';
    restart.addEventListener('click', diagReset);
    diagLines.appendChild(restart);
  });
}

function diagReset() {
  diagLines.innerHTML = '';
  diagChoices.innerHTML = '';
  delete diagState.besoin;
  delete diagState.forme;
  diagAsk('besoin');
}
diagAsk('besoin');

/* ═══ révélations au défilement ═══ */
const revealTargets = document.querySelectorAll(
  '.section-head, .frame-card, .stock-row, .step, .faq-list details, .bulletin-inner, .diag-panel'
);
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window && !REDUCED) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in'));
}

/* ═══ le bulletin ═══ */
document.getElementById('bulletin-form').addEventListener('submit', e => {
  e.preventDefault();
  const input = document.getElementById('bulletin-email');
  if (!input.checkValidity()) {
    input.setAttribute('aria-invalid', 'true');
    showToast('adresse incomplète — vérifiez votre email');
    input.focus();
    return;
  }
  e.target.hidden = true;
  document.getElementById('bulletin-done').hidden = false;
});
