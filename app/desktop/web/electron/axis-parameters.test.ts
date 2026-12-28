import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import net from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { axisParameters } from './axis-parameters.js'

const revision = 'a'.repeat(64)

test('parameter edits use the fixed socket and require a complete native reply', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'axis-parameters-'))
  const path = join(directory, 'test.sock')
  const requests: string[] = []
  let response = `ok ${revision}\naxes=XYZBC\nmodel=trivkins\nX.maxFeed=120\n.\n`
  const server = net.createServer({ allowHalfOpen: true }, socket => {
    let data = ''
    socket.setEncoding('utf8')
    socket.on('data', chunk => { data += chunk })
    socket.on('end', () => {
      requests.push(data)
      socket.write(response.slice(0, 5))
      socket.end(response.slice(5))
    })
  })
  await new Promise<void>(resolve => server.listen(path, resolve))
  t.after(async () => {
    await new Promise<void>(resolve => server.close(() => resolve()))
    await rm(directory, { recursive: true })
  })
  const connect = net.createConnection
  t.mock.method(net, 'createConnection', (options: net.IpcNetConnectOpts) => {
    assert.equal(options.path, '/run/betterlinuxcnc-startup-config.sock')
    return connect({ ...options, path })
  })
  const initial = await axisParameters(5)
  assert.equal(initial.revision, revision)
  assert.equal(initial.values['X.maxFeed'], '120')
  const changes = { 'X.maxFeed': '240', 'C.min': '' }
  await axisParameters(5, { revision, changes })
  assert.deepEqual(requests, ['read 5\n.\n', `save 5 ${revision}\nX.maxFeed=240\nC.min=\n.\n`])
  await assert.rejects(axisParameters(5, { revision, changes: { 'X.min': '1\nY.min=2' } }))
  await assert.rejects(axisParameters(5, { revision: 'bad', changes }))
  await assert.rejects(axisParameters(8))
  assert.equal(requests.length, 2)
  response = 'error 配置已更改\n.\n'
  await assert.rejects(axisParameters(5, { revision, changes }), /配置已更改/)
  response = `ok ${revision}\naxes=XYZBC\nmodel=trivkins\n`
  await assert.rejects(axisParameters(5), /响应无效/)
  response += 'axes=XYZ\n.\n'
  await assert.rejects(axisParameters(5), /响应无效/)
})
