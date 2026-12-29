import { app } from 'electron'

// Observe the application's request before main initializes. Chromium can
// still disable hardware on its own when a host lacks a usable GPU.
app.disableHardwareAcceleration = () => {
  app.commandLine.appendSwitch('test-acceleration-disabled')
}
await import('../dist-electron/electron/main.js')
