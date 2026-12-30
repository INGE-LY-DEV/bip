const { app, BrowserWindow, Tray, Menu, ipcMain, screen, nativeImage, protocol, session, shell, systemPreferences } = require('electron');
const fs = require('fs'), path = require('path');
const maj = require('./maj'), modele = require('./modele');

// L'interface est servie par bip:// : une origine sûre, nécessaire au micro et au moteur de dictée.
protocol.registerSchemesAsPrivileged([{ scheme: 'bip', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.json': 'application/json' };
async function servir(req) {
  const chemin = decodeURIComponent(new URL(req.url).pathname);
  const [, zone] = chemin.split('/');
  const racine = zone === 'vendor' ? global.BIP.vendor : zone === 'modele' ? modele.dossier() : path.join(__dirname, 'ui');
  const f = path.resolve(racine, zone === 'vendor' ? chemin.slice(8) : zone === 'modele' ? chemin.replace(/^\/modele\/whisper-small\//, '') : chemin.slice(1));
  if (!f.startsWith(racine + path.sep)) return new Response('', { status: 403 });
  try {
    return new Response(await fs.promises.readFile(f), { headers: {
      'content-type': TYPES[path.extname(f)] || 'application/octet-stream',
      'cross-origin-opener-policy': 'same-origin', 'cross-origin-embedder-policy': 'require-corp'
    } });
  } catch { return new Response('', { status: 404 }); }
}
let majInfo = { etat: 'a-jour' };
async function verifierMaj(manuel) {
  try { majInfo = await maj.chercher(); }
  catch (e) { console.error('Mise à jour :', e.message); if (manuel) commande('maj', { etat: 'erreur' }); return; }
  if (manuel || majInfo.etat !== 'a-jour') commande('maj', majInfo);
  menus();
}
function relancer() { app.relaunch(); app.quit(); }

if (!app.requestSingleInstanceLock()) app.quit();
const SKINS = { robot: 'Bip, le petit robot', mina: 'Mina, façon manga', chat: 'Moka, le chat', loup: 'Loustic, le loup malin', oiseau: 'Turbo, l’oiseau coureur', ver: 'Siroco, le ver des sables' };
let win, tray, etat = null;
const fichier = () => path.join(app.getPath('userData'), 'taches.json');

function lire() {
  try { return JSON.parse(fs.readFileSync(fichier(), 'utf8')); }
  catch (e) {
    // Fichier illisible : on le met de côté plutôt que de l'écraser.
    if (e.code !== 'ENOENT') try { fs.renameSync(fichier(), fichier() + '.abime-' + Date.now()); } catch {}
    return null;
  }
}
function ecrire(e) {
  const tmp = fichier() + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(e, null, 1));
  fs.renameSync(tmp, fichier());
}

// La fenêtre, transparente, couvre un écran entier (sans la barre des menus ni le Dock) ; les clics la traversent hors du personnage et de la liste.
function cadre() {
  const d = screen.getAllDisplays().find(d => d.id === etat?.ecran) || screen.getPrimaryDisplay();
  return { ...d.workArea, id: d.id };
}
function changerEcran(id) {
  etat = { taches: [], ...etat, ecran: id };
  replacer();
}
function replacer() {
  if (!win) return;
  const { id, ...b } = cadre();
  win.setBounds(b); commande('cadre', { ...b, id }); menus();
}
function creer() {
  const { id, ...bornes } = cadre();
  win = new BrowserWindow({
    ...bornes, title: 'Bip', frame: false, transparent: true, hasShadow: false, resizable: false, movable: false,
    minimizable: false, maximizable: false, fullscreenable: false, show: false, backgroundColor: '#00000000',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true }
  });
  win.setAlwaysOnTop(true, 'floating');
  if (process.platform === 'darwin') win.setVisibleOnAllWorkspaces(true, { skipTransformProcessType: true });
  win.setIgnoreMouseEvents(true, { forward: true });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.loadURL('bip://app/index.html');
  win.once('ready-to-show', () => { win.showInactive(); });
  win.on('closed', () => { win = null; });
}
const commande = (c, v) => win && win.webContents.send('commande', c, v);
function ouvrir() { if (win) { win.show(); commande('ouvrir'); } }

function menus() {
  const n = etat ? etat.taches.filter(t => !t.fait).length : 0;
  const skin = etat?.skin || 'robot', ecrans = screen.getAllDisplays();
  const communs = [
    { label: 'Ouvrir mes tâches', click: ouvrir },
    { label: 'Dicter une tâche', click: () => { ouvrir(); commande('dicter'); } },
    { label: 'Lire mes tâches', click: () => commande('lire') },
    { type: 'separator' },
    { label: 'Apparence', submenu: Object.entries(SKINS).map(([id, label]) => ({ label, type: 'radio', checked: id === skin, click: () => commande('skin', id) })) },
    { label: 'Position', submenu: [
      { label: 'Au sol', type: 'radio', checked: etat?.place?.mode !== 'plafond' && etat?.place?.mode !== 'nuage', click: () => commande('place', 'sol') },
      { label: 'Au plafond', type: 'radio', checked: etat?.place?.mode === 'plafond', click: () => commande('place', 'plafond') },
      ...(etat?.place?.mode === 'nuage' ? [{ label: 'Sur son nuage', type: 'radio', checked: true }] : [])
    ] },
    ...(ecrans.length > 1 ? [{ label: 'Écran', submenu: ecrans.map((d, i) => ({ label: d.label || `Écran ${i + 1}`, type: 'radio', checked: d.id === cadre().id, click: () => changerEcran(d.id) })) }] : []),
    { label: 'Rester sur place', type: 'checkbox', checked: !!etat?.pause, click: i => commande('pause', i.checked) },
    { type: 'separator' },
    majInfo.etat === 'prete' ? { label: `Redémarrer pour passer à la version ${majInfo.version}`, click: relancer }
      : majInfo.etat === 'dmg' ? { label: `Télécharger la version ${majInfo.version}`, click: () => shell.openExternal(majInfo.lien) }
        : { label: 'Rechercher une mise à jour', click: () => verifierMaj(true) },
    { label: 'Version ' + global.BIP.version, enabled: false }
  ];
  if (tray) {
    tray.setTitle(n ? ' ' + n : '');
    tray.setToolTip(n ? `${n} tâche${n > 1 ? 's' : ''} en cours` : 'Rien en cours');
    tray.setContextMenu(Menu.buildFromTemplate([...communs, { type: 'separator' }, { label: 'Quitter Bip', click: () => app.quit() }]));
  }
  app.dock?.setBadge(n ? String(n) : '');
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'Bip', submenu: [{ label: 'À propos de Bip', role: 'about' }, { type: 'separator' }, { label: 'Masquer Bip', role: 'hide' }, { label: 'Quitter Bip', role: 'quit' }] },
    { label: 'Édition', submenu: [{ label: 'Annuler', role: 'undo' }, { label: 'Rétablir', role: 'redo' }, { type: 'separator' }, { label: 'Couper', role: 'cut' }, { label: 'Copier', role: 'copy' }, { label: 'Coller', role: 'paste' }, { label: 'Tout sélectionner', role: 'selectAll' }] },
    { label: 'Tâches', submenu: communs }
  ]));
}

app.whenReady().then(() => {
  etat = lire();
  if (etat && !Array.isArray(etat.taches)) etat = null;
  protocol.handle('bip', servir);
  const micro = (wc, droit, d) => droit === 'media' && (d.securityOrigin || d.requestingUrl || '').startsWith('bip://app') && !(d.mediaTypes || [d.mediaType]).includes('video');
  session.defaultSession.setPermissionRequestHandler((wc, droit, ok, d) => ok(micro(wc, droit, d)));
  session.defaultSession.setPermissionCheckHandler((wc, droit, o, d) => droit === 'media' && d.mediaType !== 'video' && o.startsWith('bip://app'));
  ipcMain.handle('micro', () => process.platform === 'darwin' ? systemPreferences.askForMediaAccess('microphone') : true);
  ipcMain.handle('modelePresent', () => modele.present());
  ipcMain.handle('modeleTelecharger', async () => {
    try { await modele.telecharger(p => commande('telechargement', p)); return true; }
    catch (e) { console.error('Modèle :', e.message); return false; }
  });
  ipcMain.on('reglagesMicro', () => shell.openExternal('x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone'));
  ipcMain.on('appliquerMaj', () => majInfo.etat === 'dmg' ? shell.openExternal(majInfo.lien) : relancer());
  ipcMain.once('pret', () => { global.BIP.pret(); if (process.argv.includes('--essai')) { console.log('essai: interface prête', global.BIP.version, win.getBounds()); return app.quit(); } verifierMaj(); setInterval(verifierMaj, 6 * 3600e3); });
  ipcMain.handle('lire', () => etat);
  ipcMain.on('ecrire', (_, e) => { etat = e; ecrire(e); menus(); });
  ipcMain.on('clics', (_, s) => win?.setIgnoreMouseEvents(!s, { forward: true }));
  ipcMain.handle('cadre', cadre);
  ipcMain.on('versEcran', (_, p) => {
    const d = screen.getDisplayNearestPoint({ x: Math.round(p.x), y: Math.round(p.y) });
    if (d.id !== cadre().id) changerEcran(d.id);
  });
  ipcMain.on('focus', () => win?.focus());
  const img = nativeImage.createFromPath(path.join(__dirname, 'trayTemplate.png'));
  img.setTemplateImage(true);
  tray = new Tray(img);
  menus(); creer();
  for (const ev of ['display-metrics-changed', 'display-added', 'display-removed']) screen.on(ev, replacer);
});
app.on('activate', ouvrir);
app.on('second-instance', ouvrir);
app.on('window-all-closed', () => app.quit());
