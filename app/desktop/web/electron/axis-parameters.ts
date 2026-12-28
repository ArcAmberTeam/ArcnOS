// Transport for the local Rust axis parameter service.
import net from 'node:net'
import { decodeAxisReply, encodeAxisRequest, type AxisParameterDocument, type AxisParameterEdit } from '../bridge.js'

export async function axisParameters(count: unknown, edit?: AxisParameterEdit): Promise<AxisParameterDocument> {
  const input = encodeAxisRequest(count, edit)
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ path: '/run/betterlinuxcnc-startup-config.sock', allowHalfOpen: true })
    const chunks: Buffer[] = []
    let size = 0
    socket.setTimeout(360000, () => socket.destroy(new Error('轴配置服务超时，请刷新状态')))
    socket.once('connect', () => socket.end(input))
    socket.on('data', (part: Buffer) => {
      size += part.length
      if (size > 32768) socket.destroy(new Error('轴配置服务响应过大'))
      else chunks.push(part)
    })
    socket.once('error', error => reject(new Error('无法访问本机轴配置服务 · ' + error.message)))
    socket.once('end', () => {
      try {
        resolve(decodeAxisReply(Buffer.concat(chunks).toString('utf8'), count))
      } catch (err) { reject(err) }
    })
  })
}
