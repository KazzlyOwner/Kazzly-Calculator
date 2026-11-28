const { app, BrowserWindow } = require('electron');
const path = require('path');

function crear() {
  const w = new BrowserWindow({
    width: 430,
    height: 860,
    minWidth: 340,
    minHeight: 560,
    backgroundColor: '#000000',
    autoHideMenuBar: true,
    title: 'Calculadora',
    icon: path.join(__dirname, 'build', 'icon.png')
  });
  w.setMenuBarVisibility(false);
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
}

app.whenReady().then(() => {
  crear();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) crear();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
