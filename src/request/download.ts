import { createAxiosByinterceptors } from './base'

export const download = createAxiosByinterceptors({
  responseType: 'arraybuffer' // arraybuffer是js中提供处理二进制的接口
}) as any
