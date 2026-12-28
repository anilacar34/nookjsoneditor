import { app, BrowserWindow, dialog, Menu, shell } from 'electron'
import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'

import * as db from './db.js'
import { startServer } from './server.js'

/**
 * `DB_PATH` overrides the location; otherwise the database lives in Electron's
 * per-user app-data directory (`~/.config/nookjson` on Linux,
 * `%APPDATA%\nookjson` on Windows,
 * `~/Library/Application Support/nookjson` on macOS).
 */
function resolveDbPath() {
  return process.env.DB_PATH || path.join(app.getPath('userData'), 'db.sqlite')
}

// The app was called `ac-json-storage` before, and Electron names the app-data
// directory after the app — so the rename alone would start everyone on an
// empty store. On the first run under the new name the old database is copied
// across (copied, not moved: the old install keeps working if it is still
// around). SQLite's -wal/-shm side files go with it when present.
// Fixed so the page's origin, and with it localStorage, is the same every
// launch. NOOKJSON_PORT overrides it (0 = any free port).
const APP_PORT = Number(process.env.NOOKJSON_PORT ?? 47615)

async function migrateLegacyDb(dbPath) {
  if (process.env.DB_PATH) return
  const legacyPath = path.join(app.getPath('appData'), 'ac-json-storage', 'db.sqlite')
  if (existsSync(dbPath) || !existsSync(legacyPath)) return
  await fs.mkdir(path.dirname(dbPath), { recursive: true })
  for (const suffix of ['', '-wal', '-shm']) {
    if (existsSync(legacyPath + suffix)) await fs.copyFile(legacyPath + suffix, dbPath + suffix)
  }
}

let mainWindow = null
let server = null
let database = null

/**
 * Raises the native save dialog and writes the export there. The renderer
 * cannot touch the filesystem, so `POST /api/documents/export` hands the bytes
 * over to this instead.
 *
 * @returns the chosen path, or `null` when the dialog was dismissed.
 */
async function saveFile(defaultName, bytes) {
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, {
    defaultPath: defaultName,
    filters: [{ name: 'JSON', extensions: ['json'] }],
  })
  if (canceled || !filePath) return null

  await fs.writeFile(filePath, bytes)
  return filePath
}

function buildMenu() {
  // Kept minimal and hidden behind Alt (see `autoHideMenuBar`): the app has no
  // menu-driven features, but the roles keep the standard editing and window
  // accelerators registered.
  const template = [
    ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    { role: 'windowMenu' },
  ]
  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}

// The window has no title bar of its own: the tab strip and the logo row drag
// it, and the system's window buttons are drawn over the strip. Its height is
// `.top-strip` in style.css, without the bottom border.
const TITLE_BAR_HEIGHT = 39

/** Paints the window buttons to match the theme the page is showing. */
function paintTitleBar(color) {
  if (!mainWindow || process.platform === 'darwin' || !/^#[0-9a-f]{6}$/i.test(color ?? '')) return
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16))
  const light = 0.299 * r + 0.587 * g + 0.114 * b > 140
  mainWindow.setTitleBarOverlay({ color, symbolColor: light ? '#3a3a3a' : '#e4e4e4', height: TITLE_BAR_HEIGHT })
}

function createWindow(url) {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    center: true,
    title: 'nookjson',
    backgroundColor: '#ffffff',
    titleBarStyle: 'hidden',
    titleBarOverlay: { height: TITLE_BAR_HEIGHT },
    trafficLightPosition: { x: 14, y: 13 },
    icon: path.join(import.meta.dirname, '..', 'build', 'icon.png'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      // The window only ever loads the loopback server and talks to it over
      // `fetch`, so it needs no privileged APIs at all.
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
    },
  })

  mainWindow.webContents.on('did-change-theme-color', (_event, color) => paintTitleBar(color))
  mainWindow.once('ready-to-show', () => mainWindow.show())
  mainWindow.on('closed', () => {
    mainWindow = null
  })

  // Anything that is not our own loopback origin belongs in the user's browser.
  const isAppUrl = (target) => target.startsWith(url) || target === url.slice(0, -1)
  mainWindow.webContents.setWindowOpenHandler(({ url: target }) => {
    if (!isAppUrl(target)) shell.openExternal(target)
    return { action: 'deny' }
  })
  mainWindow.webContents.on('will-navigate', (event, target) => {
    if (!isAppUrl(target)) {
      event.preventDefault()
      shell.openExternal(target)
    }
  })

  mainWindow.loadURL(url)
}

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (!mainWindow) return
    if (mainWindow.isMinimized()) mainWindow.restore()
    mainWindow.focus()
  })

  app.whenReady().then(async () => {
    try {
      const dbPath = resolveDbPath()
      await migrateLegacyDb(dbPath)
      database = db.open(dbPath)
      server = await startServer(database, { saveFile, port: APP_PORT })
    } catch (err) {
      dialog.showErrorBox('nookjson', `Failed to start:\n\n${err.stack ?? err.message}`)
      app.exit(1)
      return
    }

    buildMenu()
    createWindow(server.url)

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow(server.url)
    })
  })

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
  })

  app.on('will-quit', async () => {
    await server?.close()
    database?.close()
  })
}
