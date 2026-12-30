// Mises à jour : on lit le fichier publié avec la dernière version GitHub, on le range, il sert au prochain démarrage.
const { app, net } = require('electron');
const fs = require('fs'), path = require('path');
const { AMORCE, maj, lire, noter, plusRecente } = global.BIP;
const DEPOT = 'https://github.com/INGE-LY-DEV/bip';
const adresse = () => (!app.isPackaged && process.env.BIP_MAJ) || DEPOT + '/releases/latest/download/bip-maj.json';

async function chercher() {
  const r = await net.fetch(adresse(), { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const m = await r.json();
  if (!/^\d+\.\d+\.\d+$/.test(m.version) || typeof m.fichiers !== 'object') throw new Error('fichier de mise à jour invalide');
  if (!plusRecente(m.version, global.BIP.version)) return { etat: 'a-jour' };
  if (m.amorce > AMORCE) return { etat: 'dmg', version: m.version, lien: DEPOT + '/releases/latest' };
  const e = lire();
  if (e?.version === m.version) return e.essais >= 2 ? { etat: 'a-jour' } : { etat: 'prete', version: m.version };
  const tmp = path.join(maj, 'tmp'), cible = path.join(maj, m.version);
  fs.rmSync(tmp, { recursive: true, force: true });
  for (const [nom, contenu] of Object.entries(m.fichiers)) {
    const f = path.resolve(tmp, nom);
    if (!f.startsWith(tmp + path.sep)) throw new Error('chemin interdit');
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, Buffer.from(contenu, 'base64'));
  }
  fs.rmSync(cible, { recursive: true, force: true });
  fs.renameSync(tmp, cible);
  noter({ version: m.version, essais: 0 });
  for (const d of fs.readdirSync(maj)) if (/^\d/.test(d) && d !== m.version && d !== global.BIP.version) fs.rmSync(path.join(maj, d), { recursive: true, force: true });
  return { etat: 'prete', version: m.version };
}
module.exports = { chercher, DEPOT };
