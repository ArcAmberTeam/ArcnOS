import { app, BrowserWindow, dialog, ipcMain, type IpcMainEvent, type IpcMainInvokeEvent } from 'electron'
import { dirname, join } from 'node:path'
import { createConnection } from 'node:net'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { performance } from 'node:perf_hooks'
import { ControllerSession } from './session.js'
import type { ModelLibrary } from './model-library.js'
import { ManualController } from './manual-controller.js'
import { MaintenanceTerminal } from './maintenance-terminal.js'
import type { ControlState } from '../bridge.js'

const kiosk = process.argv.includes('--kiosk') || process.env.BETTERCNC_KIOSK === '1'
const desktopPreview = process.argv.includes('--desktop-preview')
let handoff = process.env.BETTERCNC_KIOSK_HANDOFF
delete process.env.BETTERCNC_KIOSK_HANDOFF
if (process.platform === 'linux' && (kiosk || process.argv.includes('--kiosk-status'))) {
  app.disableHardwareAcceleration()
}
const directory = dirname(fileURLToPath(import.meta.url))
const page = join(directory, '../../dist/index.html')
const argument = (name: string) => {
  const index = process.argv.indexOf(name)
  return index >= 0 ? process.argv[index + 1] : undefined
}
const session = new ControllerSession(argument('--socket') || process.env.BETTERCNC_SOCKET, argument('--ini') || argument('-ini'))
let window: BrowserWindow | undefined
let timer: NodeJS.Timeout | undefined
const terminal = new MaintenanceTerminal(message => {
  if (window && !window.webContents.isDestroyed()) window.webContents.send('terminal:event', message)
})
let listening = false
let sequence = 0
let inFlight: number | undefined
let latest: ControlState | undefined
let painted = false
let mounted = false

// A visible frame and a live renderer are independent of machine connectivity.
function notifyVisible() {
  if (!kiosk || desktopPreview || !painted || !mounted || !window?.isVisible()
    || process.platform !== 'linux' || !handoff || !/^[a-f0-9]{32}$/.test(handoff)) return
  const socket = createConnection('\0betterlinuxcnc-visible-' + handoff)
  handoff = undefined
  socket.once('connect', () => socket.end())
  socket.once('error', () => socket.destroy())
  socket.setTimeout(1000, () => socket.destroy())
  socket.unref()
}

async function openLibrary() {
  const { ModelLibrary } = await import('./model-library.js')
  const models = new ModelLibrary(join(app.isPackaged && !desktopPreview
    ? '/var/lib/betterlinuxcnc/programs' : app.getPath('userData'), '3dlist'))
  const examples = app.isPackaged ? join(process.resourcesPath, '3dlist') : join(app.getAppPath(), '../../../3dlist')
  // A failed sample upgrade must not hide existing user models.
  await models.initialize(examples).catch(error => console.error('Model library initialization failed', error))
  return models
}

let library: Promise<ModelLibrary> | undefined
function models() {
  return library ??= openLibrary().catch(error => { library = undefined; throw error })
}

function publishState(state: ControlState) {
  if (!listening || !window || window.webContents.isDestroyed()) return
  if (inFlight !== undefined) {
    latest = state
    return
  }
  inFlight = ++sequence
  window.webContents.send('control:state', inFlight, state)
}

const controller = new ManualController(session, () => performance.now(),
  () => !!window && window.isFocused() && !window.isMinimized() && window.isVisible(),
  publishState)

function trustedSender(event: IpcMainEvent | IpcMainInvokeEvent) {
  return !!window && event.sender === window.webContents && event.senderFrame === window.webContents.mainFrame
    && event.senderFrame?.url === pathToFileURL(page).href
}

function authorize(event: IpcMainEvent | IpcMainInvokeEvent) {
  if (!trustedSender(event)) throw new Error('无效控制页面来源')
}

// Recheck the requesting frame after an optional adapter finishes loading.
function onDemand<T>(load: () => Promise<T>) {
  return async (event: IpcMainInvokeEvent) => {
    authorize(event)
    const adapter = await load()
    authorize(event)
    return adapter
  }
}

app.whenReady().then(async () => {
  if (process.argv.includes('--kiosk-status')) {
    window = new BrowserWindow({
      title: 'BetterLinuxCNC', fullscreen: true, frame: false, focusable: false, show: false,
      skipTaskbar: true, backgroundColor: '#f5f5f7',
      webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false },
    })
    window.removeMenu()
    window.once('ready-to-show', () => {
      window?.showInactive()
      if (window?.isVisible()) process.stdout.write('{"kioskStatus":"visible"}\n')
    })
    await window.loadFile(join(dirname(page), 'kiosk-status.html'))
    return
  }
  ipcMain.handle('terminal:open', (event, id, cols, rows) => { authorize(event); return terminal.open(id, cols, rows) })
  ipcMain.on('terminal:enabled', (event, enabled) => { if (trustedSender(event)) terminal.setEnabled(enabled) })
  ipcMain.on('terminal:input', (event, id, text) => { if (trustedSender(event)) terminal.input(id, text) })
  ipcMain.on('terminal:resize', (event, id, cols, rows) => { if (trustedSender(event)) terminal.resize(id, cols, rows) })
  ipcMain.on('terminal:consumed', (event, id, length) => { if (trustedSender(event)) terminal.consumed(id, length) })
  ipcMain.on('terminal:close', (event, id) => { if (trustedSender(event)) terminal.close(id) })
  const system = onDemand(() => import('./system-info.js'))
  const catalog = onDemand(models)
  ipcMain.handle('system:info', async event => (await system(event)).getSystemInfo())
  ipcMain.handle('models:list', async event => (await catalog(event)).list())
  ipcMain.handle('models:read', async (event, name, revision, file) =>
    (await catalog(event)).read(name, revision, file))
  if (!desktopPreview) registerMachineHandlers()
  window = new BrowserWindow({
    width: 1024, height: 632, minWidth: 760, minHeight: 600, backgroundColor: '#f5f5f7',
    title: desktopPreview ? 'BetterLinuxCNC · 离线预览' : 'BetterLinuxCNC', autoHideMenuBar: true,
    fullscreen: process.argv.includes('--fullscreen') || process.env.BETTERCNC_FULLSCREEN === '1',
    kiosk,
    webPreferences: {
      preload: join(directory, 'preload.cjs'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false,
      additionalArguments: desktopPreview ? ['--desktop-preview'] : [],
    },
  })
  if (desktopPreview) window.on('page-title-updated', event => event.preventDefault())
  window.removeMenu()
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  window.webContents.on('will-navigate', event => { void controller.stop(); event.preventDefault() })
  window.webContents.on('did-start-loading', () => {
    listening = false
    mounted = false
    inFlight = undefined
    latest = undefined
    terminal.setEnabled(false)
    void controller.stop()
  })
  window.webContents.on('dom-ready', () => { listening = true })
  window.webContents.on('render-process-gone', () => { terminal.setEnabled(false); controller.close() })
  window.webContents.on('unresponsive', () => { void controller.stop() })
  window.webContents.session.setPermissionRequestHandler((_contents, _permission, callback) => callback(false))
  window.on('blur', () => { void controller.stop() })
  window.on('minimize', () => { void controller.stop() })
  window.on('hide', () => { void controller.stop() })
  window.on('closed', () => { terminal.setEnabled(false); controller.close(); window = undefined })
  window.once('ready-to-show', () => { painted = true; notifyVisible() })
  window.on('show', notifyVisible)
  await window.loadFile(page)
  if (!desktopPreview) {
    timer = setInterval(() => { controller.watchdog(); void controller.poll() }, 100)
    void controller.poll()
  }
  if (process.argv.includes('--smoke-test')) setTimeout(() => app.quit(), 1500)
}).catch(error => { console.error(error); app.exit(1) })

function registerMachineHandlers() {
  ipcMain.handle('control:demo', (event, revision, xyz, confirmed, fixture) => {
    authorize(event)
    return controller.startDemo(async () => (await models()).verifyDemo(revision, fixture !== undefined), xyz, confirmed, fixture)
  })
  ipcMain.handle('control:demo-stop', event => { authorize(event); return controller.stopDemo() })
  ipcMain.handle('control:model', (event, name, revision, confirmed: unknown) => {
    authorize(event)
    return controller.startModel(async () => (await models()).programPath(name, revision), confirmed)
  })
  const accounts = onDemand(() => import('./admin-sudo.js'))
  const parameters = onDemand(() => import('./axis-parameters.js'))
  const profiles = onDemand(() => import('./maintenance.js'))
  ipcMain.handle('maintenance-account:status', async event => (await accounts(event)).maintenanceStatus())
  ipcMain.handle('maintenance-account:set', async (event, enabled: unknown, password: unknown) => {
    const account = await accounts(event)
    if (!window?.isFocused()) throw new Error('请在机床屏幕上操作')
    return account.setMaintenanceEnabled(enabled, password)
  })
  ipcMain.handle('admin-sudo:status', async event => (await accounts(event)).adminSudoStatus())
  ipcMain.handle('admin-sudo:setup-required', async event => (await accounts(event)).adminSetupRequired())
  ipcMain.handle('admin-sudo:enroll', async (event, maintenancePassword: unknown, password: unknown) =>
    (await accounts(event)).enrollAdmin(maintenancePassword, password))
  ipcMain.handle('admin-sudo:set', async (event, enabled: unknown, password: unknown) =>
    (await accounts(event)).setAdminSudo(enabled, password))
  ipcMain.handle('axis-profile:read', async (event, count: unknown) =>
    (await parameters(event)).axisParameters(count))
  ipcMain.handle('axis-profile:save', async (event, count: unknown, revision: unknown, changes: unknown) =>
    (await parameters(event)).axisParameters(count, { revision, changes }))
  ipcMain.handle('axis-profile:status', async event => (await profiles(event)).axisProfileStatus())
  ipcMain.handle('axis-profile:request', async (event, count: unknown) =>
    (await profiles(event)).requestAxisProfile(count))
  ipcMain.handle('control:state', event => {
    authorize(event)
    // The operator UI requests its initial snapshot from Vue's mount hook.
    mounted = true
    notifyVisible()
    return controller.state
  })
  ipcMain.on('control:state-consumed', (event, id: unknown) => {
    if (!trustedSender(event) || inFlight === undefined || id !== inFlight) return
    inFlight = undefined
    if (latest) {
      const state = latest
      latest = undefined
      publishState(state)
    }
  })
  ipcMain.handle('control:limit', (event, id: unknown, decision: unknown) => { authorize(event); return controller.handleLimit(id, decision) })
  ipcMain.handle('control:manual-home', (event, decision: unknown) => { authorize(event); return controller.finishManualHome(decision) })
  ipcMain.handle('control:home-all', (event, confirmed: unknown, revision) => {
    authorize(event)
    return controller.homeAll(confirmed, revision === undefined ? undefined : async () => (await models()).verifyDemo(revision, true))
  })
  ipcMain.handle('control:power', (event, enabled: unknown) => { authorize(event); return controller.setPower(enabled) })
  ipcMain.handle('control:block-delete', (event, enabled: unknown) => { authorize(event); return controller.setBlockDelete(enabled) })
  ipcMain.handle('control:flood', (event, enabled: unknown) => { authorize(event); return controller.setFlood(enabled) })
  ipcMain.handle('control:spindle', (event, direction: unknown, rpm?: unknown) => { authorize(event); return controller.setSpindle(direction, rpm) })
  ipcMain.handle('control:feed', (event, ratio: unknown) => { authorize(event); return controller.setFeedOverride(ratio) })
  ipcMain.handle('control:start', (event, request: unknown) => { authorize(event); return controller.start(request) })
  ipcMain.handle('control:choose-program', async event => {
    authorize(event)
    const owner = window
    if (!owner || !controller.state.connected) throw new Error('控制服务未就绪')
    const result = await dialog.showOpenDialog(owner, {
      title: '选择加工程序', properties: ['openFile'], defaultPath: controller.programDirectory,
      filters: [{ name: '加工程序', extensions: ['ngc', 'nc', 'gcode'] }],
    })
    if (!result.canceled && result.filePaths.length === 1) {
      authorize(event)
      await controller.loadProgram(result.filePaths[0])
    }
  })
  ipcMain.handle('control:cycle', (event, file: unknown) => { authorize(event); return controller.startCycle(file) })
  ipcMain.handle('control:estop', event => { authorize(event); return controller.emergencyStop() })
  ipcMain.handle('control:estop-reset', (event, confirmed: unknown) => { authorize(event); return controller.resetEmergencyStop(confirmed) })
  ipcMain.on('control:heartbeat', event => { try { authorize(event); controller.heartbeat() } catch {} })
  ipcMain.on('control:stop', event => { try { authorize(event); void controller.stop() } catch {} })
}

app.on('before-quit', () => { terminal.setEnabled(false); if (timer) clearInterval(timer); controller.close() })
app.on('window-all-closed', () => app.quit())
process.on('SIGTERM', () => app.quit())
process.on('SIGINT', () => app.quit())
