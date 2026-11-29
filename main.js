const { app, BrowserWindow, Menu } = require('electron');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  const w = new BrowserWindow({ width: 1200, height: 900, title: 'Sandblocks Ultimate', backgroundColor: '#090b0f', autoHideMenuBar: true });
  w.loadFile('index.html');
  w.webContents.on('before-input-event', (e, i) => { if (i.key === 'F11' && i.type === 'keyDown') w.setFullScreen(!w.isFullScreen()); });
});
app.on('window-all-closed', () => app.quit());
