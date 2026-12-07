// DANEST POS desktop app: opens your hosted POS in its own window.
// Because it loads the live site, every update you publish to GitHub reaches the app
// automatically, and the site's own offline cache keeps working.
const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('path');

const APP_URL = 'https://ernestarthur34.github.io/bigben/';
const ORIGIN = new URL(APP_URL).origin;

app.setAppUserModelId('com.danest.pos');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  let win;

  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  const sameOrigin = (u) => { try { return new URL(u).origin === ORIGIN; } catch (e) { return false; } };

  function createWindow() {
    win = new BrowserWindow({
      width: 1366, height: 820, minWidth: 900, minHeight: 600,
      title: 'DANEST POS',
      backgroundColor: '#0b1330',
      icon: path.join(__dirname, 'build', 'icon.png'),
      autoHideMenuBar: true,
      webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
    });
    win.maximize();

    // links to other sites (WhatsApp, etc.) open in the normal browser
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (sameOrigin(url) || url.startsWith('blob:') || url === 'about:blank') return { action: 'allow' };
      shell.openExternal(url);
      return { action: 'deny' };
    });
    win.webContents.on('will-navigate', (e, url) => {
      if (!sameOrigin(url) && !url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); }
    });

    // no internet and nothing cached yet: show a friendly page that reconnects by itself
    win.webContents.on('did-fail-load', (e, code, desc, url, isMainFrame) => {
      if (isMainFrame && code !== -3) win.loadFile(path.join(__dirname, 'offline.html'));
    });

    win.loadURL(APP_URL);
  }

  app.whenReady().then(() => {
    // camera (barcode scan, product photos), clipboard and fullscreen, for the POS site only
    const allowed = ['media', 'clipboard-read', 'clipboard-sanitized-write', 'fullscreen', 'notifications', 'geolocation'];
    session.defaultSession.setPermissionRequestHandler((wc, permission, cb, details) => {
      cb(allowed.includes(permission) && sameOrigin(details.requestingUrl || wc.getURL()));
    });
    session.defaultSession.setPermissionCheckHandler((wc, permission, origin) => allowed.includes(permission) && sameOrigin(origin));

    Menu.setApplicationMenu(Menu.buildFromTemplate([{
      label: 'DANEST POS',
      submenu: [
        { role: 'reload' }, { role: 'forceReload' }, { role: 'togglefullscreen' },
        { type: 'separator' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { role: 'resetZoom' },
        { type: 'separator' }, { role: 'quit' }
      ]
    }]));

    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });

  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
