'use strict';
/* --- Bandeau d'information de la carte --- */
const info = $('#info');
function informer(texte, bouton, action, pct) {
  info.hidden = !texte; if (!texte) return;
  $('#infoTexte').textContent = texte;
  $('#infoBouton').hidden = !bouton; $('#infoBouton').textContent = bouton || ''; $('#infoBouton').onclick = action || null;
  $('#jauge').hidden = pct === undefined; if (pct !== undefined) jauge(pct);
}
function jauge(p) { $('#jauge i').style.width = p + '%'; }
let effacer;
function passager(texte, bouton, action) { informer(texte, bouton, action); clearTimeout(effacer); effacer = setTimeout(() => { if ($('#infoTexte').textContent === texte) informer(); }, 6000); }

function annoncerMaj(m) {
  if (m.etat === 'a-jour') return dire('Je suis à jour !');
  if (m.etat === 'erreur') return dire('Pas de réponse, je réessaierai.');
  dire('Une nouvelle version est prête !');
  informer(`Version ${m.version} prête`, m.etat === 'dmg' ? 'Télécharger' : 'Redémarrer', () => stock.appliquerMaj());
}

/* --- Lecture à voix haute --- */
const synthese = window.speechSynthesis;
function voixFr() {
  const v = synthese.getVoices().filter(v => v.lang.replace('_', '-').toLowerCase().startsWith('fr') && v.localService);
  const rang = v => (/premium/i.test(v.name) ? 0 : /enhanced|amélior/i.test(v.name) ? 1 : /audrey|amélie|amelie|thomas|aurélie|marie/i.test(v.name) ? 2 : 3) + (/fr.fr/i.test(v.lang) ? 0 : .5);
  return v.sort((a, b) => rang(a) - rang(b))[0];
}
synthese?.getVoices(); // premier appel : lance le chargement des voix
let lecture = 0;
function finLecture() { lecture++; synthese.cancel(); occupe = false; perso.classList.remove('parle'); $('#ecouter').setAttribute('aria-pressed', false); planifier(); }
function lireTaches() {
  if (!synthese) return;
  if (occupe) { if ($('#ecouter').getAttribute('aria-pressed') === 'true') finLecture(); return; }
  const t = enCours(), n = t.length;
  const phrases = n ? [`Tu as ${n === 1 ? 'une tâche' : n + ' tâches'} en cours.`, ...t.map(t => t.texte)] : ['Tu n’as rien en cours. Profite !'];
  arreter(); occupe = true; const moi = ++lecture;
  $('#ecouter').setAttribute('aria-pressed', true);
  const voix = voixFr();
  phrases.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p);
    u.lang = 'fr-FR'; if (voix) u.voice = voix;
    u.onstart = () => {
      if (moi !== lecture) return;
      perso.classList.add('parle');
      document.querySelectorAll('li.lu').forEach(l => l.classList.remove('lu'));
      if (n && i) $(`li[data-id="${t[i - 1].id}"]`)?.classList.add('lu');
    };
    u.onend = u.onerror = () => {
      if (moi !== lecture) return;
      perso.classList.remove('parle');
      if (i === phrases.length - 1) { document.querySelectorAll('li.lu').forEach(l => l.classList.remove('lu')); finLecture(); }
    };
    synthese.speak(u);
  });
}
if (synthese) $('#ecouter').onclick = lireTaches; else $('#ecouter').hidden = true;

/* --- Dictée --- */
const btn = $('#dicter');
btn.hidden = !stock.micro;
btn.onclick = () => dicter();
let arretMicro = null, ouvrier = null, repos, preparation = false;

async function micropret() {
  if (!await stock.modelePresent()) return void informer('La dictée se fait sur ton Mac. Premier usage : 250 Mo à télécharger.', 'Télécharger', telechargerModele);
  if (!await stock.micro()) return void informer('Bip n’a pas accès au micro.', 'Ouvrir les réglages', () => stock.reglagesMicro());
  return true;
}
async function dicter() {
  if (arretMicro) return arretMicro();
  if (occupe && $('#ecouter').getAttribute('aria-pressed') === 'true') finLecture();
  if (btn.disabled || occupe || preparation) return;
  preparation = true;
  try { if (!await micropret()) return; } finally { preparation = false; }
  occupe = true; arreter(); btn.setAttribute('aria-pressed', true); perso.classList.add('ecoute');
  informer('Je t’écoute…');
  let son;
  try { son = enregistrer(); chargerOuvrier(); son = await son; }
  catch (e) { console.error(e); son = null; finDictee(); return passager('Je n’arrive pas à ouvrir le micro.'); }
  finally { arretMicro = null; btn.setAttribute('aria-pressed', false); btn.style.removeProperty('--niveau'); perso.classList.remove('ecoute'); }
  if (!son) { finDictee(); return passager('Je n’ai rien entendu.', 'Réessayer', dicter); }
  btn.disabled = true; informer('J’écris…');
  try {
    const texte = (await transcrire(son)).trim().replace(/[.\s]+$/, '');
    finDictee(); informer();
    if (!texte) return passager('Je n’ai pas compris.', 'Réessayer', dicter);
    ajouter(texte[0].toUpperCase() + texte.slice(1));
  } catch (e) { console.error(e); finDictee(); passager('La dictée a échoué.', 'Réessayer', dicter); }
}
function finDictee() { occupe = false; btn.disabled = false; planifier(); }

async function telechargerModele() {
  btn.disabled = true; informer('Téléchargement de la dictée…', null, null, 0);
  const ok = await stock.modeleTelecharger(); btn.disabled = false;
  if (ok) { informer('La dictée est prête.', 'Dicter', dicter); dire('Je sais écouter !'); }
  else informer('Le téléchargement a échoué.', 'Réessayer', telechargerModele);
}

// Enregistre jusqu'au silence (ou au second clic) et rend du son mono 16 kHz, ou null si personne n'a parlé.
async function enregistrer() {
  const flux = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false } });
  const ctx = new AudioContext({ sampleRate: 16000 });
  try {
    const an = ctx.createAnalyser(); an.fftSize = 1024; ctx.createMediaStreamSource(flux).connect(an);
    const rec = new MediaRecorder(flux), bouts = []; rec.ondataavailable = e => bouts.push(e.data);
    const fini = new Promise(r => { rec.onstop = r; });
    const tampon = new Float32Array(an.fftSize), t0 = performance.now();
    let parle = 0, dernier = t0, bruit = .004;
    rec.start();
    await new Promise(stop => {
      const tic = setInterval(() => {
        an.getFloatTimeDomainData(tampon);
        const v = Math.sqrt(tampon.reduce((s, x) => s + x * x, 0) / tampon.length), t = performance.now();
        if (v > Math.max(.01, bruit * 3)) { parle++; dernier = t; } else bruit = bruit * .95 + v * .05;
        btn.style.setProperty('--niveau', Math.min(1, v * 9));
        if ((parle > 3 && t - dernier > 1700) || (parle <= 3 && t - t0 > 8000) || t - t0 > 28000) arretMicro();
      }, 50);
      arretMicro = () => { clearInterval(tic); stop(); };
    });
    rec.stop(); await fini;
    if (parle <= 3) return null;
    return (await ctx.decodeAudioData(await new Blob(bouts).arrayBuffer())).getChannelData(0);
  } finally { flux.getTracks().forEach(p => p.stop()); ctx.close(); }
}
function chargerOuvrier() {
  clearTimeout(repos);
  if (!ouvrier) ouvrier = new Worker('dictee.js', { type: 'module' });
  return ouvrier;
}
function transcrire(son) {
  const o = chargerOuvrier();
  return new Promise((ok, ko) => {
    o.onmessage = e => e.data.erreur ? ko(new Error(e.data.erreur)) : ok(e.data.texte);
    o.onerror = e => ko(new Error(e.message));
    o.postMessage(son);
  }).finally(() => { repos = setTimeout(() => { ouvrier?.terminate(); ouvrier = null; }, 120000); }); // libère la mémoire
}
