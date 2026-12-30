// Modèle de dictée (Whisper small), téléchargé une seule fois puis utilisé hors ligne.
const { app, net } = require('electron');
const fs = require('fs'), path = require('path');
const { once } = require('events');
const SOURCE = 'https://huggingface.co/onnx-community/whisper-small/resolve/36050c46d777d46dc4b5f43f6d90574fc38f8732/';
const FICHIERS = ['config.json', 'generation_config.json', 'preprocessor_config.json', 'tokenizer.json', 'tokenizer_config.json',
  'onnx/encoder_model_quantized.onnx', 'onnx/decoder_model_merged_quantized.onnx'];
const TOTAL = 252e6;
const dossier = () => path.join(app.getPath('userData'), 'modele', 'whisper-small');
const present = () => FICHIERS.every(f => fs.existsSync(path.join(dossier(), f)));

let enCours = null;
function telecharger(suivre) {
  return enCours ||= (async () => {
    let recu = 0, dernier = -1;
    for (const f of FICHIERS) {
      const cible = path.join(dossier(), f);
      if (fs.existsSync(cible)) { recu += fs.statSync(cible).size; continue; }
      fs.mkdirSync(path.dirname(cible), { recursive: true });
      const r = await net.fetch(SOURCE + f);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const attendu = r.headers.get('content-encoding') ? 0 : Number(r.headers.get('content-length')) || 0;
      const s = fs.createWriteStream(cible + '.part'); let n = 0;
      for await (const bout of r.body) {
        n += bout.length; recu += bout.length;
        if (!s.write(bout)) await once(s, 'drain');
        const p = Math.min(99, Math.floor(recu / TOTAL * 100));
        if (p !== dernier) suivre(dernier = p);
      }
      s.end(); await once(s, 'finish');
      if (attendu && attendu !== n) throw new Error('téléchargement incomplet');
      fs.renameSync(cible + '.part', cible);
    }
  })().finally(() => { enCours = null; });
}
module.exports = { dossier, present, telecharger };
