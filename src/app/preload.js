const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('bip', {
  lire: () => ipcRenderer.invoke('lire'),
  ecrire: e => ipcRenderer.send('ecrire', e),
  clics: solide => ipcRenderer.send('clics', solide),
  pret: () => ipcRenderer.send('pret'),
  micro: () => ipcRenderer.invoke('micro'),
  reglagesMicro: () => ipcRenderer.send('reglagesMicro'),
  modelePresent: () => ipcRenderer.invoke('modelePresent'),
  modeleTelecharger: () => ipcRenderer.invoke('modeleTelecharger'),
  appliquerMaj: () => ipcRenderer.send('appliquerMaj'),
  cadre: () => ipcRenderer.invoke('cadre'),
  versEcran: p => ipcRenderer.send('versEcran', p),
  focus: () => ipcRenderer.send('focus'),
  surCommande: f => ipcRenderer.on('commande', (_, c, v) => f(c, v))
});
