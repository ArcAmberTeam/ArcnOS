import type { BufferGeometry, Matrix4 } from 'three'

const vertex = `#version 300 es
layout(location = 0) in vec3 position;
uniform mat4 projection;
void main() {
  gl_Position = projection * vec4(position, 1.0);
}`

// The orthographic depth gradient gives the front-facing normal in the same
// screen coordinates as the CPU rasterizer, including meshes without normals.
const fragment = `#version 300 es
precision highp float;
uniform float depthScale;
out vec4 color;
void main() {
  vec2 slope = vec2(dFdx(gl_FragCoord.z), -dFdy(gl_FragCoord.z)) * depthScale;
  vec3 normal = normalize(vec3(slope, -1.0));
  vec3 light = normalize(vec3(-0.4, -0.65, -0.7));
  float tone = 128.0 + 92.0 * dot(normal, light) + 20.0 * pow(-normal.z, 12.0);
  color = vec4((vec3(tone) + vec3(-10.0, -2.0, 8.0)) / 255.0, 1.0);
}`

// Each model worker owns one context. Only the projection changes on orbit.
export function createMeshRenderer(geometry: BufferGeometry) {
  const canvas = new OffscreenCanvas(1, 1)
  const gl = canvas.getContext('webgl2', { alpha: true, depth: true, antialias: true })
  if (!gl) return
  const program = gl.createProgram()
  if (!program) return
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)
  const projection = gl.getUniformLocation(program, 'projection')
  const depthScale = gl.getUniformLocation(program, 'depthScale')
  const position = geometry.getAttribute('position')
  const buffer = gl.createBuffer()
  if (!buffer || !projection || !depthScale || !(position.array instanceof Float32Array)) return
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, position.array, gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0)
  gl.enable(gl.DEPTH_TEST)
  if (gl.getError() !== gl.NO_ERROR) return

  return (matrix: Matrix4, width: number, height: number) => {
    if (gl.isContextLost()) return
    const resized = canvas.width !== width || canvas.height !== height
    if (resized) {
      canvas.width = width
      canvas.height = height
      if (gl.drawingBufferWidth !== width || gl.drawingBufferHeight !== height) return
      gl.viewport(0, 0, width, height)
    }
    const m = matrix.elements
    gl.uniformMatrix4fv(projection, false, m)
    gl.uniform1f(depthScale, width * Math.hypot(m[0], m[4], m[8]) / Math.hypot(m[2], m[6], m[10]))
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, position.count)
    if (resized && gl.getError() !== gl.NO_ERROR) return
    const frame = canvas.transferToImageBitmap()
    if (!gl.isContextLost()) return frame
    frame.close()
  }
}
