// Fabrique dist/bip-maj.json, le fichier que les apps installées téléchargent pour se mettre à jour.
const fs = require('fs'), path = require('path');
const amorce = Number(fs.readFileSync('src/amorce.js', 'utf8').match(/const AMORCE = (\d+)/)[1]), fichiers = {};
for (const e of fs.readdirSync('src/app', { recursive: true, withFileTypes: true })) if (e.isFile()) {
  const f = path.join(e.parentPath, e.name); fichiers[path.relative('src/app', f).split(path.sep).join('/')] = fs.readFileSync(f).toString('base64');
}
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/bip-maj.json', JSON.stringify({ version: require('../package.json').version, amorce, fichiers }));
