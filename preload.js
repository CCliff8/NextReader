const { contextBridge, ipcRenderer, webUtils } = require('electron');
const on = (ch) => (cb) => ipcRenderer.on(ch, (_, ...a) => cb(...a));
contextBridge.exposeInMainWorld('api', {
  listDir: (d) => ipcRenderer.invoke('list-dir', d),
  renameFile: (p, n) => ipcRenderer.invoke('rename-file', p, n),
  reveal: (p) => ipcRenderer.send('reveal', p),
  readBinary: (p) => ipcRenderer.invoke('read-binary', p),
  readFile: (p) => ipcRenderer.invoke('read-file', p),
  writeFile: (p, c) => ipcRenderer.invoke('write-file', p, c),
  saveImage: (p, t, b) => ipcRenderer.invoke('save-image', p, t, b),
  saveAs: (n, c) => ipcRenderer.invoke('save-as', n, c),
  confirmDiscard: (n) => ipcRenderer.invoke('confirm-discard', n),
  pathFor: (file) => webUtils.getPathForFile(file),
  openPaths: (paths) => ipcRenderer.send('open-paths', paths),
  setTheme: (t) => ipcRenderer.send('set-theme', t),
  on: (ch, cb) => ipcRenderer.on(ch, (_, ...a) => cb(...a)),
});
