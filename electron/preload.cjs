const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  isElectron: true,
  platform: process.platform,
  getCaptureSources: () => ipcRenderer.invoke('capture:get-sources'),
  setPendingSource: (sourceId) => ipcRenderer.invoke('capture:set-pending-source', sourceId),
  startProcessAudio: (pid) => ipcRenderer.invoke('audio-capture:start', pid),
  stopProcessAudio: () => ipcRenderer.invoke('audio-capture:stop'),
  onAudioChunk: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, chunk) => callback(chunk);
    ipcRenderer.on('audio-capture:data', handler);
    return () => {
      ipcRenderer.removeListener('audio-capture:data', handler);
    };
  }
});
