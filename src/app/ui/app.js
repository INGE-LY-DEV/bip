'use strict';
const $ = s => document.querySelector(s);
const perso = $('#perso'), ombre = $('#ombre'), bulle = $('#bulle'), carte = $('#carte'), champ = $('#champ');
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const L = 168, H = 176;                       // taille du personnage
const pioche = a => a[Math.random() * a.length | 0];
const borne = (v, a, b) => Math.max(a, Math.min(b, v));

/* --- Données --- */
const CLE = 'bip-taches';
const stock = window.bip || {                  // hors de l'app (aperçu web) : stockage du navigateur
  lire: async () => { try { return JSON.parse(localStorage.getItem(CLE)); } catch { return null; } },
  ecrire: e => { try { localStorage.setItem(CLE, JSON.stringify(e)); } catch {} },
  clics() {}, surCommande() {}, focus() {}, versEcran() {}, cadre: async () => null
};
let etat = { taches: [], skin: 'robot', pause: false, place: { mode: 'sol', h: 0 } };
const enCours = () => etat.taches.filter(t => !t.fait);
const sauver = () => stock.ecrire(etat);

/* --- Affichage de la liste --- */
const ICO = {
  coche: '<svg viewBox="0 0 24 24"><path d="M5 13l5 5L19 7"/></svg>',
  croix: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
function ligne(t) {
  const li = document.createElement('li');
  li.dataset.id = t.id; li.className = t.fait ? 'fait' : '';
  li.innerHTML = `<button class="coche"><i>${ICO.coche}</i></button><div class="texte"></div><button class="ico">${ICO.croix}</button>`;
  const [c, x] = li.querySelectorAll('button'), txt = li.querySelector('.texte');
  txt.textContent = t.texte;
  c.setAttribute('aria-label', (t.fait ? 'Remettre en cours : ' : 'Marquer comme faite : ') + t.texte);
  c.title = t.fait ? 'Remettre en cours' : 'Marquer comme faite';
  x.setAttribute('aria-label', 'Retirer : ' + t.texte); x.title = 'Retirer';
  c.onclick = () => basculer(t.id); x.onclick = () => retirer(t.id);
  if (!t.fait) { txt.title = 'Double-clic pour modifier'; txt.ondblclick = () => modifier(t, txt); }
  return li;
}
function modifier(t, txt) {
  txt.contentEditable = 'true'; txt.focus();
  getSelection().selectAllChildren(txt);
  let fini = false;
  const fin = ok => {
    if (fini) return; fini = true;
    const v = txt.textContent.trim().replace(/\s+/g, ' ');
    if (ok && v) { t.texte = v; sauver(); }
    rendre();
  };
  txt.onblur = () => fin(true);
  txt.onkeydown = e => {
    if (e.key === 'Enter') { e.preventDefault(); fin(true); }
    if (e.key === 'Escape') { e.stopPropagation(); fin(false); }
  };
}
function rendre() {
  const avant = new Map([...document.querySelectorAll('li')].map(l => [l.dataset.id, l.getBoundingClientRect().top]));
  const a = enCours(), f = etat.taches.filter(t => t.fait).sort((x, y) => y.faitLe - x.faitLe);
  $('#aFaire').replaceChildren(...a.map(ligne));
  $('#faites').replaceChildren(...f.map(ligne));
  $('#titre').textContent = a.length ? `${a.length} tâche${a.length > 1 ? 's' : ''} en cours` : 'Rien en cours';
  $('#vide').hidden = a.length > 0;
  $('#vide').textContent = f.length ? 'Tout est fait. Bravo !' : 'Note ta première tâche, je la garde pour toi.';
  $('#titreFaites').hidden = !f.length;
  $('#nbFaites').textContent = `Faites (${f.length})`;
  if (!calme) document.querySelectorAll('li').forEach(l => {
    const y = avant.get(l.dataset.id);
    if (y === undefined) return;
    const d = y - l.getBoundingClientRect().top;
    if (d) l.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
  });
}
function pancarte(saut) {
  const n = enCours().length, c = perso.querySelector('.count');
  c.textContent = n ? n : '✓';
  c.classList.toggle('long', n > 99);
  perso.dataset.pile = Math.min(3, n);
  perso.setAttribute('aria-label', `${n} tâche${n > 1 ? 's' : ''} en cours. Ouvrir la liste`);
  if (saut && !calme) perso.querySelector('.note').animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.5) rotate(-9deg)' }, { transform: 'scale(.92) rotate(4deg)' }, { transform: 'none' }],
    { duration: 480, easing: 'ease-out' });
}
function habiller(id) {
  etat.skin = SKINS[id] ? id : 'robot';
  document.body.dataset.skin = etat.skin;
  perso.innerHTML = skinSVG(etat.skin);
  document.querySelectorAll('.skin').forEach(b => b.setAttribute('aria-pressed', b.dataset.skin === etat.skin));
  pancarte();
}

/* --- Actions --- */
function ajouter(texte) {
  texte = texte.trim().replace(/\s+/g, ' ');
  if (!texte) return;
  const t = { id: crypto.randomUUID(), texte, fait: false, creeLe: Date.now() };
  etat.taches.unshift(t); sauver(); rendre();
  $('#defile').scrollTop = 0;
  const li = $(`li[data-id="${t.id}"]`);
  if (!calme) li.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
  volPapier(texte).then(() => {
    pancarte(true); humeur('hop', 600);
    dire(pioche(["C'est noté !", 'Je garde ça !', 'Et une de plus !']));
  });
}
function basculer(id) {
  const t = etat.taches.find(t => t.id === id); if (!t) return;
  const li = $(`li[data-id="${id}"]`);
  t.fait = !t.fait;
  if (!t.fait) { delete t.faitLe; sauver(); rendre(); pancarte(true); dire('On reprend !'); return; }
  t.faitLe = Date.now(); sauver();
  li.classList.add('fait'); li.style.pointerEvents = 'none';
  if (!calme) li.querySelector('.coche svg').animate([{ strokeDashoffset: 24 }, { strokeDashoffset: 0 }], { duration: 260 });
  const reste = enCours().length;
  pancarte(true); confettis(reste ? 24 : 60); humeur('fete', 1500);
  dire(reste ? pioche(['Bien joué !', 'Et hop, une de moins !', 'Ça avance !']) : 'Tout est fait, bravo !');
  setTimeout(rendre, calme ? 0 : 480);
}
let dernier = null, minuterie;
function retirer(id) {
  const i = etat.taches.findIndex(t => t.id === id); if (i < 0) return;
  const r = $(`li[data-id="${id}"]`).getBoundingClientRect();
  const [t] = etat.taches.splice(i, 1);
  proposerAnnulation([[i, t]], 'Tâche retirée');
  sauver(); rendre(); boule(r); humeur('jette', 850); pancarte(!t.fait);
  dire(pioche(['À la corbeille !', 'Hop, envolée !']));
}
function proposerAnnulation(lot, texte) {
  dernier = lot; $('#annuler').hidden = false; $('#annulerTexte').textContent = texte;
  clearTimeout(minuterie); minuterie = setTimeout(() => { dernier = null; $('#annuler').hidden = true; }, 7000);
}
$('#btnAnnuler').onclick = () => {
  if (!dernier) return;
  for (const [i, t] of dernier) etat.taches.splice(i, 0, t);
  dernier = null; $('#annuler').hidden = true;
  sauver(); rendre(); pancarte(true); dire('La revoilà !');
};
$('#viderFaites').onclick = () => {
  const lot = etat.taches.map((t, i) => [i, t]).filter(([, t]) => t.fait);
  etat.taches = enCours();
  proposerAnnulation(lot, lot.length > 1 ? `${lot.length} tâches retirées` : 'Tâche retirée');
  sauver(); rendre(); humeur('jette', 850);
};
$('#formulaire').onsubmit = e => { e.preventDefault(); ajouter(champ.value); champ.value = ''; champ.focus(); };

/* --- Effets --- */
function poser(classe, x, y, html = '') {
  const d = document.createElement('div');
  d.className = 'vol ' + classe; d.style.left = x + 'px'; d.style.top = y + 'px'; d.innerHTML = html;
  document.body.append(d); return d;
}
async function volPapier(texte) {
  if (calme) return;
  const a = champ.getBoundingClientRect(), b = perso.querySelector('.note').getBoundingClientRect();
  const p = poser('papier', a.left, a.top); p.textContent = texte;
  const dx = b.left + b.width / 2 - a.left - 60, dy = b.top + b.height / 2 - a.top - 22;
  await p.animate([
    { transform: 'scale(1)' },
    { transform: `translate(${dx * .5}px,${Math.min(-30, dy * .2)}px) rotate(-14deg) scale(1.050)`, offset: .4 },
    { transform: `translate(${dx}px,${dy}px) rotate(10deg) scale(.3)` }
  ], { duration: 620, easing: 'ease-in-out' }).finished;
  p.remove();
}
function boule(r) {
  if (calme) return;
  const p = poser('papier', r.left + 40, r.top); p.style.width = '200px';
  p.animate([{ transform: 'none', borderRadius: '3px' }, { transform: 'scale(.12,.5) rotate(50deg)', borderRadius: '50%' }], { duration: 240, easing: 'ease-in' }).finished.then(() => {
    p.remove();
    const sens = x + L / 2 > innerWidth / 2 ? -1 : 1;
    const b = poser('boule', r.left + 125, r.top + 5, '<svg viewBox="0 0 30 30"><path d="M8 3l9-1 8 5 3 9-5 9-9 3-9-4-3-9z" fill="var(--paper)"/><path d="M8 3l6 8-12 4M14 11l11-4M14 11l4 9 10-4M18 20l-4 8M18 20 5 24" stroke="var(--paper2)" stroke-width="2" fill="none"/></svg>');
    const bas = innerHeight - r.top - 38;
    b.animate([
      { transform: 'none', easing: 'cubic-bezier(.2,.6,.6,1)' },
      { transform: `translate(${sens * 130}px,-60px) rotate(${sens * 220}deg)`, offset: .35, easing: 'cubic-bezier(.5,0,.9,.6)' },
      { transform: `translate(${sens * 260}px,${bas}px) rotate(${sens * 520}deg)`, offset: .75, easing: 'ease-out' },
      { transform: `translate(${sens * 310}px,${bas - 22}px) rotate(${sens * 640}deg)`, offset: .87, easing: 'ease-in' },
      { transform: `translate(${sens * 345}px,${bas}px) rotate(${sens * 760}deg)`, opacity: 1, offset: .97 },
      { transform: `translate(${sens * 350}px,${bas}px) rotate(${sens * 770}deg)`, opacity: 0 }
    ], { duration: 1150 }).finished.then(() => b.remove());
  });
}
function confettis(n) {
  if (calme) return;
  const r = perso.getBoundingClientRect(), cx = r.left + L * .42, cy = etat.place.mode === 'plafond' ? r.bottom - 50 : r.top + 50;
  for (let i = 0; i < n; i++) {
    const c = poser('conf', cx, cy);
    c.style.background = pioche(['#FF7B5F', '#2BA899', '#FFC93C', '#5B8DEF', '#E86AA6']);
    const dx = (Math.random() - .5) * 340, h = 60 + Math.random() * 130, t = Math.random() * 900;
    c.animate([
      { transform: 'none', easing: 'cubic-bezier(.1,.7,.4,1)' },
      { transform: `translate(${dx * .7}px,${-h}px) rotate(${t}deg)`, offset: .35, easing: 'cubic-bezier(.5,0,.9,.7)' },
      { transform: `translate(${dx}px,${H - 60}px) rotate(${t * 2}deg)`, opacity: 0 }
    ], { duration: 1100 + Math.random() * 600 }).finished.then(() => c.remove());
  }
}
let finHumeur, finBulle;
function humeur(m, ms) {
  clearTimeout(finHumeur); arreter();
  delete perso.dataset.mood; void perso.offsetWidth;
  perso.dataset.mood = m;
  finHumeur = setTimeout(() => delete perso.dataset.mood, ms);
}
function dire(t) {
  bulle.textContent = t; bulle.classList.add('on'); placer();
  clearTimeout(finBulle); finBulle = setTimeout(() => bulle.classList.remove('on'), 1900);
}

/* --- Promenade --- */
let occupe = false; // Bip écoute ou parle : il reste sur place
let x = 0, y = 0, vy = 0, chute = false, cible = null, dernierT = 0, tourne = false, survol = false, prise = null, prochain;
const cadreWeb = () => ({ x: 0, y: 0, width: innerWidth, height: innerHeight });
let cadre = cadreWeb(); // zone de l'écran couverte par la fenêtre
const ouvert = () => !carte.classList.contains('ferme');
function placer() {
  perso.style.transform = `translate3d(${x}px,${-y}px,0)`;
  ombre.style.transform = `translate3d(${x}px,0,0) scale(${borne(1 - y / 500, .4, 1)})`;
  $('#nuage').style.transform = `translate3d(${x}px,${-y + 22}px,0)`;
  const w = bulle.offsetWidth, gauche = x + 14 - w;
  bulle.style.transform = `translate3d(${gauche > 6 ? gauche : Math.min(x + L + 2, innerWidth - w - 6)}px,${-y - (etat.place.mode === 'plafond' ? 50 : 96)}px,0)`;
}
function placerCarte() {
  const g = borne(x + L * .42 - 178, 12, Math.max(12, innerWidth - 368));
  carte.style.left = g + 'px'; carte.style.setProperty('--ox', x + L * .42 - g + 'px');
  // Au-dessus du personnage s'il y a la place, sinon en dessous.
  const dessus = innerHeight - y - H, bas = dessus < 380 && y > dessus;
  carte.style.top = bas ? innerHeight - y + 14 + 'px' : 'auto';
  carte.style.bottom = bas ? 'auto' : y + H + 14 + 'px';
  carte.style.maxHeight = Math.min(440, (bas ? y : dessus) - 24) + 'px';
  carte.style.setProperty('--oy', bas ? '0%' : '100%');
}
const regarder = d => perso.style.setProperty('--look', d);
function arreter() { cible = null; perso.classList.remove('marche'); planifier(); }
function planifier(ms = 2500 + Math.random() * 5500) {
  clearTimeout(prochain);
  prochain = setTimeout(partir, ms);
}
function partir() {
  if (etat.pause || calme || ouvert() || occupe || survol || prise || chute || perso.dataset.mood) return planifier();
  const max = innerWidth - L;
  let d; do { d = Math.random() * max; } while (Math.abs(d - x) < Math.min(120, max / 3));
  cible = borne(d, x - 700, x + 700);
  regarder(cible > x ? 1 : -1); perso.classList.add('marche'); lancer();
}
function lancer() { if (!tourne) { tourne = true; dernierT = performance.now(); requestAnimationFrame(image); } }
function image(t) {
  const dt = Math.min(.05, (t - dernierT) / 1000); dernierT = t;
  if (cible !== null) {
    const pas = (SKINS[etat.skin].vitesse || 62) * dt;
    if (Math.abs(cible - x) <= pas) { x = cible; regarder(0); arreter(); } else x += Math.sign(cible - x) * pas;
  }
  if (chute) {
    vy -= 2600 * dt; y = Math.max(0, y + vy * dt);
    if (!y) { vy = 0; chute = false; humeur('hop', 550); if (ouvert()) placerCarte(); }
  }
  placer(); verifierClics();
  if (cible !== null || chute) requestAnimationFrame(image); else tourne = false;
}

/* --- Ouverture, glisser, clics traversants --- */
function basculerCarte(on = !ouvert()) {
  if (on === ouvert()) { if (on) champ.focus(); return; }
  if (on) { arreter(); regarder(0); placerCarte(); humeur('salut', 1100); }
  carte.classList.toggle('ferme', !on); carte.inert = !on;
  if (on) { stock.focus(); champ.focus({ preventScroll: true }); } else { champ.blur(); planifier(); }
  verifierClics();
}
$('#fermer').onclick = () => basculerCarte(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && ouvert()) basculerCarte(false); });
perso.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); basculerCarte(); } };
perso.onpointerdown = e => {
  if (e.button) return;
  perso.setPointerCapture(e.pointerId); chute = false; arreter();
  prise = { px: e.screenX, py: e.screenY, gx: cadre.x + x, gy: cadre.y + cadre.height - H - y, bouge: false };
};
perso.onpointermove = e => {
  if (!prise) return;
  const dx = e.screenX - prise.px, dy = e.screenY - prise.py;
  if (!prise.bouge && Math.hypot(dx, dy) < 6) return;
  if (!prise.bouge) { prise.bouge = true; perso.classList.add('drag'); if (ouvert()) basculerCarte(false); }
  // Le curseur sort de cet écran : la fenêtre le suit sur l'autre.
  if (e.screenX < cadre.x || e.screenX >= cadre.x + cadre.width || e.screenY < cadre.y || e.screenY >= cadre.y + cadre.height) stock.versEcran({ x: e.screenX, y: e.screenY });
  prise.dx = dx; prise.dy = dy; suivre();
};
perso.onpointerup = perso.onpointercancel = e => {
  if (!prise) return;
  const { bouge } = prise; prise = null; perso.classList.remove('drag');
  if (bouge) lacher(); else if (e.type === 'pointerup') clicPerso();
};
// Un clic ouvre ou ferme la liste, un double-clic ouvre le micro, un clic pendant l'écoute la termine.
let dernierClic = 0, fermeture;
function clicPerso() {
  const t = performance.now(), double = t - dernierClic < 350;
  clearTimeout(fermeture);
  if (arretMicro) { dernierClic = 0; return arretMicro(); }
  dernierClic = double ? 0 : t;
  if (double) { basculerCarte(true); if (stock.micro) dicter(); }
  else if (ouvert()) fermeture = setTimeout(() => basculerCarte(false), 350); // laisse le temps au second clic
  else basculerCarte(true);
}
perso.onpointerenter = () => { if (!ouvert() && !prise && !perso.dataset.mood) humeur('salut', 1100); };

let souris = null, solide = false;
function verifierClics() {
  const cibleHit = souris && document.elementFromPoint(souris[0], souris[1])?.closest('[data-hit]');
  survol = cibleHit === perso;
  const s = !!(prise || cibleHit);
  if (s !== solide) { solide = s; stock.clics(s); }
}
addEventListener('mousemove', e => { souris = [e.clientX, e.clientY]; verifierClics(); });
document.addEventListener('mouseleave', () => { souris = null; verifierClics(); });
addEventListener('resize', () => { if (!window.bip) cadre = cadreWeb(); if (prise?.bouge) suivre(); else reposer(); });

/* --- Place : au sol, sur un nuage à la hauteur voulue, ou au plafond --- */
function suivre() {
  x = borne(prise.gx + prise.dx - cadre.x, 0, Math.max(0, cadre.width - L));
  y = borne(cadre.y + cadre.height - H - prise.gy - prise.dy, 0, Math.max(0, cadre.height - H));
  vy = 0; mode(y > cadre.height - H - 70 ? 'plafond' : 'sol'); placer();
}
function mode(m) { etat.place.mode = m; document.body.dataset.mode = m; }
function lacher() {
  const max = Math.max(1, innerHeight - H);
  if (y > max - 70) { installer('plafond'); dire(pioche(['Je vois tout d’ici !', 'La tête en bas !'])); }
  else if (y > 110) installer('nuage', y / max);
  else { mode('sol'); etat.place.h = 0; chute = y > 0; sauver(); if (chute) lancer(); }
}
function installer(m, h = 0) {
  etat.place = { mode: m, h }; chute = false; sauver(); reposer(); humeur('hop', 550);
}
function reposer() {
  mode(etat.place.mode); arreter();
  const max = Math.max(0, innerHeight - H);
  x = borne(x, 0, Math.max(0, innerWidth - L));
  if (!chute) y = etat.place.mode === 'plafond' ? max : etat.place.mode === 'nuage' ? borne(etat.place.h * max, 0, max) : 0;
  placer(); if (ouvert()) placerCarte();
}

stock.surCommande((c, v) => {
  if (c === 'ouvrir') basculerCarte(true);
  if (c === 'skin') { habiller(v); sauver(); humeur('salut', 1100); }
  if (c === 'cadre') { cadre = v; etat.ecran = v.id; if (prise?.bouge) suivre(); else reposer(); sauver(); }
  if (c === 'place') installer(v);
  if (c === 'lire') lireTaches();
  if (c === 'dicter') dicter();
  if (c === 'telechargement') jauge(v);
  if (c === 'maj') annoncerMaj(v);
  if (c === 'pause') { etat.pause = v; sauver(); arreter(); regarder(0); }
});

(async () => {
  const lu = await stock.lire();
  if (lu && Array.isArray(lu.taches)) etat = { ...etat, ...lu, place: { ...etat.place, ...lu.place } };
  for (const id in SKINS) {
    const b = document.createElement('button');
    b.className = 'skin'; b.dataset.skin = id; b.title = SKINS[id].nom; b.setAttribute('aria-label', SKINS[id].nom);
    b.innerHTML = skinSVG(id); b.onclick = () => { habiller(id); sauver(); humeur('salut', 1100); };
    $('#skins').append(b);
  }
  habiller(etat.skin); rendre(); carte.inert = true;
  cadre = await stock.cadre?.() || cadreWeb();
  x = Math.max(0, innerWidth * .6 - L / 2); reposer(); planifier(1500); stock.pret?.();
})();
