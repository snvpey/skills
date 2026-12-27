const { app, BrowserWindow, Menu, net, protocol, shell } = require('electron');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

// seuls ces fichiers sont servis a la page
const FICHIERS = ['index.html', 'local.js', 'installer.txt', 'skills.json'];
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

const ouvrir = url => { if (/^https:\/\//.test(url)) shell.openExternal(url); };

function fenetre() {
  const f = new BrowserWindow({
    width: 1280, height: 900, minWidth: 380, minHeight: 500, title: 'Mes skills Claude',
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  // les liens s'ouvrent dans le navigateur, jamais dans l'app
  f.webContents.setWindowOpenHandler(({ url }) => { ouvrir(url); return { action: 'deny' }; });
  f.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://skills/')) { e.preventDefault(); ouvrir(url); } });
  f.loadURL('app://skills/index.html');
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { const f = BrowserWindow.getAllWindows()[0]; if (f) { if (f.isMinimized()) f.restore(); f.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('app', req => {
      const nom = new URL(req.url).pathname.slice(1);
      return FICHIERS.includes(nom) ? net.fetch(pathToFileURL(join(__dirname, nom)).href) : new Response('Introuvable', { status: 404 });
    });
    if (process.platform !== 'darwin') Menu.setApplicationMenu(null);
    fenetre();
    app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) fenetre(); });
  });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
