import { Matrix4, OrthographicCamera } from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

//--------//
// BEGIN: ModelViewport
export class ModelViewport {
  private camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 20)
  private controls?: OrbitControls
  private renderer = new Worker(new URL('./model.worker.ts', import.meta.url), { type: 'module' })
  private busy = false
  private dirty = false
  private cpuOnly = false
  private timeout?: number
  private cancelLoad?: () => void
  private observer?: ResizeObserver
  private disposed = false

  constructor(private canvas: HTMLCanvasElement, interactive: boolean) {
    this.camera.up.set(0, 0, 1)
    this.camera.position.set(4, -6, 4)
    this.camera.lookAt(0, 0, 0)
    if (interactive) {
      const controls = this.controls = new OrbitControls(this.camera, canvas)
      controls.minZoom = 0.25
      controls.maxZoom = 20
      controls.addEventListener('change', () => this.draw())
      this.observer = new ResizeObserver(() => this.draw())
    }
  }

  reset() { this.controls?.reset() }

  load(file: string, bytes: ArrayBuffer) {
    return new Promise<void>((resolve, reject) => {
      this.cancelLoad = () => reject(new Error('模型预览已关闭'))
      const fail = (message: string) => {
        this.cancelLoad = undefined
        this.dispose()
        reject(new Error(message))
      }
      this.timeout = window.setTimeout(() => fail('模型解析超时'), 30000)
      this.renderer.onerror = () => fail('无法加载三维预览')
      this.renderer.onmessage = ({ data }) => {
        const image: ImageData | ImageBitmap = data.image
        if (this.disposed) {
          if (image instanceof ImageBitmap) image.close()
          return
        }
        if (data.error) return fail(data.error)
        try {
          const context = this.canvas.getContext('2d')
          if (!context) return fail('画布不可用')
          if (this.canvas.width !== image.width) this.canvas.width = image.width
          if (this.canvas.height !== image.height) this.canvas.height = image.height
          if (image instanceof ImageBitmap) {
            context.clearRect(0, 0, image.width, image.height)
            context.drawImage(image, 0, 0)
          } else context.putImageData(image, 0, 0)
        } catch {
          // A driver can produce a bitmap that the compositor cannot import.
          // The worker still owns the mesh, so retry without parsing it again.
          if (image instanceof ImageBitmap && !this.cpuOnly) {
            this.cpuOnly = true
            this.busy = false
            this.draw()
            return
          }
          return fail('无法显示模型预览')
        } finally {
          if (image instanceof ImageBitmap) image.close()
        }
        clearTimeout(this.timeout)
        this.busy = false
        this.cancelLoad = undefined
        resolve()
        if (this.dirty) this.draw()
      }
      this.draw({ file, bytes })
      this.observer?.observe(this.canvas)
    })
  }

  private draw(input?: { file: string; bytes: ArrayBuffer }) {
    if (this.disposed) return
    if (this.busy) { this.dirty = true; return }
    this.busy = true
    this.dirty = false
    const w = this.canvas.clientWidth || 320, h = this.canvas.clientHeight || 240
    const scale = Math.min(2, 1600 / Math.max(w, h))
    const width = Math.round(w * scale), height = Math.round(h * scale)
    const span = 1.12 / Math.min(width, height)
    const camera = this.camera
    camera.right = width * span
    camera.left = -camera.right
    camera.top = height * span
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    const matrix = new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).toArray()
    this.renderer.postMessage({ ...input, width, height, matrix, cpuOnly: this.cpuOnly }, input ? [input.bytes] : [])
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    this.cancelLoad?.()
    this.cancelLoad = undefined
    clearTimeout(this.timeout)
    this.observer?.disconnect()
    this.controls?.dispose()
    this.renderer.terminate()
  }
}
// END: ModelViewport
//--------//
