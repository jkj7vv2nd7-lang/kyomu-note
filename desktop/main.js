const { app, BrowserWindow, Menu, protocol, net, shell, dialog } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

// app:// を安全なオリジンにする（暗号化と保存が使え、保存先も固定される）
protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

const HOME = 'app://kyomunote/index.html';
const FILES = new Set(['index.html', 'icon-180.png', 'og-image.png']);
let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1280, height: 860, minWidth: 400, minHeight: 600,
    title: 'KyomuNote',
    icon: path.join(__dirname, '..', 'icon-180.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('app://kyomunote/')) e.preventDefault();
  });
  win.loadURL(HOME);
}

function buildMenu() {
  const mac = process.platform === 'darwin';
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(mac ? [{ role: 'appMenu' }] : []),
    { label: 'ファイル', submenu: [
      { label: '印刷…', accelerator: 'CmdOrCtrl+P', click: () => win && win.webContents.print() },
      { type: 'separator' },
      mac ? { role: 'close', label: '閉じる' } : { role: 'quit', label: '終了' },
    ] },
    { role: 'editMenu', label: '編集' },
    { label: '表示', submenu: [
      { role: 'reload', label: '再読み込み' },
      { role: 'resetZoom', label: '実際のサイズ' },
      { role: 'zoomIn', label: '拡大' },
      { role: 'zoomOut', label: '縮小' },
      { role: 'togglefullscreen', label: '全画面表示' },
    ] },
  ]));
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(() => {
    protocol.handle('app', (req) => {
      const name = new URL(req.url).pathname.slice(1);
      if (!FILES.has(name)) return new Response('Not found', { status: 404 });
      return net.fetch(pathToFileURL(path.join(__dirname, '..', name)).toString());
    });
    buildMenu();
    createWindow();
    app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
  }).catch((e) => { dialog.showErrorBox('起動に失敗しました', String(e)); app.quit(); });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
