const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('ikunSyncDialog', {
  send: (action, payload) => ipcRenderer.send('sync-login-dialog:action', { action, payload }),
  onRender: (cb) => {
    if (typeof cb !== 'function') return;
    ipcRenderer.on('sync-login-dialog:render', (_event, data) => cb(data));
  }
});
