import { app, shell, BrowserWindow, ipcMain, screen } from 'electron'

import path, { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import axios from 'axios'
import icon from '../../resources/icon.png?asset' // Update path as necessary

const BaseUrl = 'http://www.shripatigroup.com/ADMedia/api/ADMedia/'

function createWindow() {
  // Get the primary display's size
  const { width, height } = screen.getPrimaryDisplay().workAreaSize

  const mainWindow = new BrowserWindow({
    icon: path.join(__dirname, '../../resources/icon.ico'),

    width: width,
    height: height,
    show: false,
    resizable: true,
    backgroundColor: 'white',
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true, // Keep contextIsolation true for security
      sandbox: false // Consider enabling sandbox mode for additional security
      // webSecurity: false, // Temporarily disables CSP (not recommended for production)
      // allowRunningInsecureContent: true, // Required if serving over HTTP
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer based on electron-vite CLI.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  // Set app user model id for Windows
  electronApp.setAppUserModelId('com.electron')

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  // IPC example: Simple ping-pong
  ipcMain.on('ping', () => console.log('pong'))

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// IPC handler for POST API call
ipcMain.handle('postCall', async (_event, { api_endpoint, payload }) => {
  try {
    const Api = `${BaseUrl}${api_endpoint}`
    const response = await axios.post(Api, payload)

    console.log('Response from API:', response.data)
    return { success: true, data: response.data }
  } catch (error: any) {
    console.error('Error in postCall:', error)
    return { success: false, error: error.message || 'Unknown error' }
  }
})

// IPC handler for GET API call
ipcMain.handle('getCall', async (_event, { api_endpoint }) => {
  try {
    const Api = `${BaseUrl}${api_endpoint}`
    const response = await axios.get(Api)

    console.log('Response from API:', response.data)
    return { success: true, data: response.data }
  } catch (error: any) {
    console.error('Error in getCall:', error)
    return { success: false, error: error.message || 'Unknown error' }
  }
})

// Example of handling before-quit event for cleanup tasks
app.on('before-quit', () => {
  // Perform cleanup tasks here
  console.log('App is quitting...')
})
