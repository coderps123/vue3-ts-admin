import ClipboardJS from 'clipboard'
import { ElMessage } from 'element-plus'

export default function (text: string, successCallBack = () => ElMessage.success('代码已复制到剪切板，可粘贴。'), errorCallBack = () => ElMessage.error('代码复制失败')) {
  const fakeEl = document.createElement('button')
  const clipboard = new ClipboardJS(fakeEl, {
    text: () => text
  })
  clipboard.on('success', () => {
    successCallBack()
    clipboard.destroy()
  })
  clipboard.on('error', () => {
    errorCallBack()
    clipboard.destroy()
  })
  fakeEl.click()
}
