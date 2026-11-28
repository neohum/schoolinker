const { app, BrowserWindow, ipcMain } = require('electron/main')
const log = require('electron-log')
const { autoUpdater } = require('electron-updater')

// 업데이터 로깅 설정
autoUpdater.logger = log
autoUpdater.logger.transports.file.level = 'info'

// 업데이트 검증 설정
autoUpdater.setFeedURL({
  provider: 'github',
  owner: 'neohum',
  repo: 'schoolinker_update',
  verifyUpdateCodeSignature: true,
  token: process.env.GH_TOKEN,
})

// 업데이트 이벤트 핸들링
autoUpdater.on('update-available', (info) => {
  log.info('Update available:', info.version)
})

autoUpdater.on('update-downloaded', (info) => {
  log.info('Update downloaded:', info.version)
})

autoUpdater.on('error', (err) => {
  log.error('Update error:', err)
})

// 앱 시작시 업데이트 체크
app.on('ready', () => {
  autoUpdater.checkForUpdatesAndNotify()
})



const createWindow = () => {
  if (fs.existsSync('school_uid.txt')) {
    const win2 = new BrowserWindow({
      width: 400,
      height: 833,
      frame: true,
      webPreferences: {
        nodeIntegration: true,
        contextIsolation: false,
      }
    })

    win2.loadFile('next.html')
    return;
  }
  const win = new BrowserWindow({
    width: 400,
    height: 833,
    frame: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  })

  win.loadFile('index.html')
  document.getElementById("saveBtn").addEventListener("click", closeApp);
}
ipcMain.on('saveData', (event, data) => {
  let fs = require('fs');
  console.log(data);
  if (fs.existsSync('school_uid.txt')) {
    fs.unlink('school_uid.txt', (err) => {
      if (err) throw err;
      console.log('File deleted!');
    });
  }
  // 0o666은 읽기/쓰기 권한을 모든 사용자에게 부여
  fs.writeFile('school_uid.txt', data, { mode: 0o666 }, (err) => {
    if (err) {
      log.error('File write error:', err);
      throw err;
    }
    console.log('Data saved');
  });

  const win = new BrowserWindow({
    width: 400,
    height: 833,
    frame: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  })

  win.loadFile('next.html')
})



app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()

    }
  })
})

ipcMain.on('close', () => {
  app.quit()
})

