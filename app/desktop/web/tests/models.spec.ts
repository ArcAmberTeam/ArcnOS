import { test, expect, _electron, chromium } from '@playwright/test'
import { access, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { strToU8, zipSync } from 'fflate'

for (const [scenario, title] of Object.entries({
  loss: 'WebGL model preview survives context loss',
  missing: 'CPU model preview works without WebGL',
  presentation: 'CPU retry displays the same mesh when bitmap presentation fails',
})) {
  test(title, async ({ baseURL }) => {
    const webgl = scenario !== 'missing'
    const firstFrame = scenario === 'loss' ? 'bitmap' : 'pixels'
    // Exercise actual shaders on the hosted runner without a physical GPU.
    const browser = await chromium.launch({ args: webgl ? ['--use-angle=swiftshader'] : [] })
    try {
      const page = await browser.newPage({ baseURL, viewport: { width: 1024, height: 600 } })
      if (!webgl) {
        // A browser flag may leave WebGL available on worker canvases.
        await page.route(/\/assets\/[^/]*worker[^/]*\.js$/, async route => {
          const response = await route.fetch()
          const body = 'OffscreenCanvas.prototype.getContext = () => null;\n' + await response.text()
          await route.fulfill({ response, body })
        })
      }
      await page.addInitScript(failPresentation => {
        const { drawImage, putImageData } = CanvasRenderingContext2D.prototype
        Object.assign(CanvasRenderingContext2D.prototype, {
          drawImage(this: CanvasRenderingContext2D, ...args: Parameters<typeof drawImage>) {
            if (failPresentation && args[0] instanceof ImageBitmap) {
              this.canvas.dataset.rejected = 'true'
              throw new DOMException('Cannot present bitmap', 'InvalidStateError')
            }
            drawImage.apply(this, args)
            if (args[0] instanceof ImageBitmap) this.canvas.dataset.frame = 'bitmap'
          },
          putImageData(this: CanvasRenderingContext2D, ...args: Parameters<typeof putImageData>) {
            putImageData.apply(this, args)
            this.canvas.dataset.frame = 'pixels'
          },
        })
        Object.assign(window, { cncModels: {
          list: async () => ({ directory: '3dlist', entries: [
            { name: 'Fixture', revision: '1', modified: 1, models: ['part.stl'] },
          ] }),
          read: async () => new TextEncoder().encode(
            'solid part\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 2 0 0\nvertex 0 2 0\nendloop\nendfacet\nendsolid part\n',
          ).buffer,
        } })
      }, scenario === 'presentation')
      await page.goto('/')
      await page.getByRole('button', { name: '模型', exact: true }).click()
      const card = page.getByRole('button', { name: 'Fixture' })
      await expect(card.locator('canvas')).toHaveAttribute('data-frame', firstFrame)
      await card.click()
      const canvas = page.getByLabel('part.stl 三维预览')
      await expect(canvas).toHaveAttribute('data-frame', firstFrame)
      if (scenario === 'presentation') await expect(canvas).toHaveAttribute('data-rejected', 'true')
      const hasMesh = () => canvas.evaluate(node => {
        const surface = node as HTMLCanvasElement
        const pixels = surface.getContext('2d')!.getImageData(0, 0, surface.width, surface.height).data
        return pixels.some((value, index) => index % 4 === 0 && value > 0)
      })
      expect(await hasMesh()).toBe(true)
      if (scenario === 'loss') {
        await expect.poll(() => page.workers().length).toBe(1)
        await page.workers()[0].evaluate(() => {
          OffscreenCanvas.prototype.transferToImageBitmap = function () {
            this.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
            throw new DOMException('Lost context', 'InvalidStateError')
          }
        })
      }
      const width = await canvas.evaluate(node => (node as HTMLCanvasElement).width)
      await page.setViewportSize({ width: 900, height: 600 })
      await expect.poll(() => canvas.evaluate(node => (node as HTMLCanvasElement).width)).not.toBe(width)
      await expect(canvas).toHaveAttribute('data-frame', 'pixels')
      expect(await hasMesh()).toBe(true)
    } finally {
      await browser.close()
    }
  })
}

test('leaving the gallery releases an unfinished thumbnail worker', async ({ page }) => {
  await page.addInitScript(() => {
    const usage = { started: 0, stopped: 0 }
    Object.assign(window, {
      usage,
      Worker: class {
        postMessage() { usage.started++ }
        terminate() { usage.stopped++ }
      },
      cncModels: {
        list: async () => ({ directory: '3dlist', entries: [
          { name: 'Fixture', revision: '1', modified: 1, models: ['part.stl'] },
        ] }),
        read: async () => new ArrayBuffer(84),
      },
    })
  })
  const usage = () => page.evaluate(() => (window as unknown as {
    usage: { started: number; stopped: number }
  }).usage)
  await page.goto('/')
  expect(await usage()).toEqual({ started: 0, stopped: 0 })
  await page.getByRole('button', { name: '模型', exact: true }).click()
  await expect.poll(usage).toEqual({ started: 1, stopped: 0 })
  await page.getByRole('button', { name: '预览', exact: true }).click()
  await expect.poll(usage).toEqual({ started: 1, stopped: 1 })
})

test('offline kiosk loads the real bundled Orbit STL and STEP without machine access', async () => {
  test.setTimeout(60000)
  const directory = await mkdtemp(join(tmpdir(), 'cnc-orbit-'))
  const desktop = await _electron.launch({ args: ['--no-sandbox', '.', '--desktop-preview', '--kiosk', '--user-data-dir=' + directory] })
  try {
    const page = await desktop.firstWindow()
    await expect(page.getByRole('heading', { name: '预览' })).toBeVisible()
    const library = join(await desktop.evaluate(({ app }) => app.getPath('userData')), '3dlist')
    await expect(access(library)).rejects.toMatchObject({ code: 'ENOENT' })
    await page.getByRole('button', { name: '模型', exact: true }).click()
    await page.getByRole('button', { name: '01 Orbit 50' }).click()
    await access(library)
    await expect(page.getByRole('button', { name: '空载演示' })).toBeDisabled()
    await expect(page.getByRole('button', { name: '加工', exact: true })).toHaveCount(0)
    expect(await page.evaluate(() => !!window.cncControl)).toBe(false)
    for (const name of ['Orbit50.stl', 'Orbit50.step']) {
      await page.getByLabel('预览文件').selectOption(name)
      const canvas = page.getByLabel(name + ' 三维预览')
      await expect(canvas).toBeVisible({ timeout: 20000 })
      expect(await canvas.evaluate(node => {
        const surface = node as HTMLCanvasElement
        return surface.getContext('2d')!.getImageData(0, 0, surface.width, surface.height).data.some(x => x > 0)
      })).toBe(true)
    }
    await page.getByRole('button', { name: '重置视角' }).click()
    await page.getByRole('button', { name: '返回模型列表' }).click()
    await expect(page.getByRole('button', { name: '01 Orbit 50' })).toBeFocused()
  } finally {
    await desktop.close()
    await rm(directory, { recursive: true, force: true })
  }
})

test('gallery previews 3MF and requires an explicit confirmation for the selected model only', async ({ page }) => {
  const file = zipSync({ '3D/3dmodel.model': strToU8(`<model><resources><object id="1"><mesh>
    <vertices><vertex x="0" y="0" z="0"/><vertex x="1" y="0" z="0"/><vertex x="0" y="1" z="0"/></vertices>
    <triangles><triangle v1="0" v2="1" v3="2"/></triangles></mesh></object></resources>
    <build><item objectid="1" transform="1 0 0 0 1 0 0 0 1 2 3 4"/></build></model>`) })
  await page.addInitScript(bytes => {
    const calls: unknown[] = []
    Object.assign(window, {
      calls,
      cncModels: {
        list: async () => ({ directory: '/programs/3dlist', entries: ['支架', '外壳', '底座'].map((name, i) => ({
          name, revision: String(i), modified: 1720000000000, models: ['part.3mf'],
          program: i ? 'job.ngc' : undefined, issue: i ? '' : '缺少加工程序',
        })) }),
        read: async () => Uint8Array.from(bytes).buffer,
      },
      cncControl: {
        getState: async () => ({ connected: true, estop: false, canLoadProgram: true, programFile: 'other.ngc' }),
        onState: () => () => {}, heartbeat: () => {}, stopJog: () => {},
        startModel: async (...args: unknown[]) => { calls.push(args) },
      },
    })
  }, Array.from(file))
  await page.goto('/')
  await page.getByRole('button', { name: '模型', exact: true }).click()
  const card = (name: string) => page.getByRole('button', { name, exact: true })
  await expect(card('支架')).toBeVisible()
  expect((await card('底座').boundingBox())!.y).toBe((await card('支架').boundingBox())!.y)
  await card('支架').click()
  await expect(page.getByLabel('part.3mf 三维预览')).toBeVisible()
  await expect(card('加工')).toBeDisabled()
  await expect(card('启动')).toBeDisabled()
  await card('返回模型列表').click()
  await card('外壳').click()
  await card('加工').click()
  await expect(page.getByRole('dialog')).toContainText('job.ngc')
  await card('取消').click()
  const calls = () => page.evaluate(() => (window as unknown as { calls: unknown[] }).calls)
  expect(await calls()).toEqual([])
  await card('加工').click()
  await card('确认并启动加工').click()
  await expect.poll(calls).toEqual([['外壳', '1', true]])
})

test('Orbit fixture needs separate onsite homing and path approvals with live position feedback', async ({ page }) => {
  await page.addInitScript(() => {
    const calls: unknown[] = []
    let notify: (state: unknown) => void
    const state = {
      connected: true, estop: false, canEstop: true, canHomeAll: true, orbitDemoFixture: true,
      orbitDemoReady: false, orbitDemoReason: '等待五轴回零', axes: {}, linearUnits: 1,
    }
    const update = (changes: object) => notify({ ...Object.assign(state, changes) })
    Object.assign(window, {
      calls, update,
      cncModels: {
        list: async () => ({ directory: '3dlist', entries: [{
          name: '01 Orbit 50', revision: 'rev', modified: 1720000000000, models: ['part.stl'], orbit: true,
          orbitProgram: 'Orbit50-XYZBC.gcode',
        }] }),
        read: async () => new TextEncoder().encode('solid part\nfacet normal 0 0 1\nouter loop\nvertex 0 0 0\nvertex 2 0 0\nvertex 0 2 0\nendloop\nendfacet\nendsolid part\n').buffer,
      },
      cncControl: {
        getState: async () => ({ ...state }), heartbeat() {}, stopJog() {},
        onState(callback: typeof notify) { notify = callback; return () => {} },
        homeAll: async (...args: unknown[]) => {
          calls.push(['home', ...args])
          update({ canHomeAll: false, manualHomingAxes: ['B', 'C'], canConfirmManualHome: true })
        },
        finishManualHome: async (decision: string) => {
          calls.push([decision])
          update({ manualHomingAxes: [], parkedXYZ: [0, 0, 0], parkedBC: [0, 0], orbitDemoReady: true, orbitDemoReason: '' })
        },
        startDemo: async (...args: unknown[]) => {
          calls.push(['demo', ...args])
          update({ orbitDemoActive: true, orbitDemoReady: false })
        },
        stopDemo: async () => { calls.push(['stop']) },
      },
    })
  })
  const calls = () => page.evaluate(() => (window as unknown as { calls: unknown[] }).calls)
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const dialog = page.getByRole('dialog')
  const update = (patch: object) => page.evaluate(value => (window as unknown as { update(value: object): void }).update(value), patch)
  await page.goto('/')
  await button('模型').click()
  await button('01 Orbit 50').click()
  await expect(page.getByText(/等待五轴回零/)).toBeVisible()
  await update({ blockDelete: true })
  await expect(button('演示加工')).toBeDisabled()
  await expect(page.getByText(/已开启程序段跳过/)).toBeVisible()
  await update({ blockDelete: false })
  await button('演示加工').click()
  await expect(dialog).toContainText('Z 轴正向回零')
  await expect(dialog).toContainText('Orbit50-XYZBC.gcode')
  await button('取消').click()
  await button('演示加工').click()
  await update({ estop: true })
  await expect(dialog).toHaveCount(0)
  await expect(button('演示加工')).toBeDisabled()
  await update({ estop: false })
  expect(await calls()).toEqual([])
  await button('演示加工').click()
  await button('确认使能并回零').click()
  await expect(dialog).toContainText('手动回零轴')
  await button('确认').click()
  await button('开始演示加工').click()
  await expect(dialog).toContainText('X 180 → Y 125 → Z −15')
  await expect(dialog).toContainText('塑料假刀')
  await page.evaluate(() => window.dispatchEvent(new Event('blur')))
  await expect(dialog).toHaveCount(0)
  await button('开始演示加工').click()
  await update({ parkedBC: [0, 0.001] })
  await expect(dialog).toHaveCount(0)
  const prior = [['home', true, 'rev'], ['confirm']]
  expect(await calls()).toEqual(prior)
  await update({ parkedBC: [0, 0] })
  await button('开始演示加工').click()
  await button('确认并启动演示加工').click()
  await button('停止演示').click()
  expect(await calls()).toEqual([...prior, ['demo', 'rev', [0, 0, 0], true,
    { id: 'plastic-x180-y125-z-15-v1', bc: [0, 0] }], ['stop']])
})
