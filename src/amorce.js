// Point d'entrée, livré avec le DMG et jamais mis à jour tout seul.
// Il lance le code de l'app le plus récent : celui du DMG, ou une mise à jour rangée dans userData/maj/<version>.
const { app } = require('electron');
const fs = require('fs'), path = require('path');
const AMORCE = 1; // à augmenter quand une version exige un nouveau DMG (Electron, vendor/)

const nombres = v => String(v).split('.').map(Number);
function plusRecente(a, b) {
  const x = nombres(a), y = nombres(b);
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}
const base = app.getVersion(), maj = path.join(app.getPath('userData'), 'maj'), suivi = path.join(maj, 'etat.json');
const lire = () => { try { return JSON.parse(fs.readFileSync(suivi, 'utf8')); } catch { return null; } };
const noter = e => { fs.mkdirSync(maj, { recursive: true }); fs.writeFileSync(suivi, JSON.stringify(e)); };

global.BIP = {
  AMORCE, version: base, code: path.join(__dirname, 'app'), vendor: path.join(__dirname, '../vendor'), maj, lire, noter, plusRecente,
  pret() { const e = lire(); if (e && e.version === global.BIP.version && e.essais) noter({ ...e, essais: 0 }); }
};
const e = lire();
let lance = false;
if (e && /^\d+\.\d+\.\d+$/.test(e.version) && plusRecente(e.version, base) && (e.essais || 0) < 2) {
  const code = path.join(maj, e.version);
  if (fs.existsSync(path.join(code, 'main.js'))) {
    // Deux démarrages ratés d'affilée : on revient à la version du DMG.
    noter({ ...e, essais: (e.essais || 0) + 1 });
    const secours = { ...global.BIP };
    Object.assign(global.BIP, { version: e.version, code });
    try { require(path.join(code, 'main.js')); lance = true; }
    catch (err) { console.error('Mise à jour illisible', err); noter({ ...e, essais: 2 }); Object.assign(global.BIP, secours); app.relaunch(); app.exit(1); lance = true; }
  }
}
if (!lance) require('./app/main.js');
