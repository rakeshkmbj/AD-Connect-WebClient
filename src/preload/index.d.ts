import { ElectronAPI } from '@electron-toolkit/preload';

declare global {
  interface Window {
    electron: ElectronAPI;
    api: unknown;
   
    adConnect: {
      apiCall: (apiEndPoint: string, payload: any) => Promise<any>;
      getCall: (apiEndPoint: string) => Promise<any>; 
    };
  }
}
