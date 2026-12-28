// Browser development reads and saves the three local preview INIs through Vite.
import { decodeAxisReply, encodeAxisRequest, type AxisCount, type AxisParameterEdit, type AxisParameterFiles } from '../../../bridge'

declare const __AXIS_PREVIEW_FILES__: boolean
async function request(count: AxisCount, edit?: AxisParameterEdit) {
  const response = await fetch('/__axis-presets', {
    method: 'POST', headers: { 'Content-Type': 'application/vnd.betterlinuxcnc.axis' }, body: encodeAxisRequest(count, edit),
  })
  if (!response.ok) throw new Error('无法读写本机预置 INI')
  return decodeAxisReply(await response.text(), count)
}

export const previewFiles: AxisParameterFiles | undefined = import.meta.env.DEV ? {
  read: count => request(count),
  save: __AXIS_PREVIEW_FILES__ ? (count, revision, changes) => request(count, { revision, changes }) : undefined,
} : undefined
