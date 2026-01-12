import { contextBridge, ipcRenderer } from 'electron';
import { electronAPI } from '@electron-toolkit/preload';

// Custom APIs for renderer
const api = {};

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI);
    contextBridge.exposeInMainWorld('api', api);
   
    contextBridge.exposeInMainWorld('adConnect', {
      apiCall: (apiEndPoint: string, payload: any) =>
        ipcRenderer.invoke('postCall', { api_endpoint: apiEndPoint, payload }),

      getCall: (apiEndPoint: string) =>
        ipcRenderer.invoke('getCall', { api_endpoint: apiEndPoint }),
    });
  } catch (error) {
    console.error(error);
  }
} else {
  // Fallback if context isolation is disabled
  // @ts-ignore
  window.electron = electronAPI;
  // @ts-ignore
  window.api = api;
  // @ts-ignore
  window.adConnect = {
    apiCall: (apiEndPoint: string, payload: any) =>
      ipcRenderer.invoke('postCall', { api_endpoint: apiEndPoint, payload }),

    getCall: (apiEndPoint: string) =>
      ipcRenderer.invoke('getCall', { api_endpoint: apiEndPoint }),
  };
}
