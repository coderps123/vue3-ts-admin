// 节流
// 在同一时间内只能触发一次响应，也就是说多余的响应不会触发
export const throttle = (fun: Function, delay: number = 500) => {
  let timer: any = null
  return function (this: any, ...args: any) {
    if (timer) return
    timer = setTimeout(() => {
      fun.apply(this, args)
      clearTimeout(timer)
      timer = null
    }, delay)
  }
}

export function getValueByObject(prop: string, record: any = {}) {
  return prop.split('.').reduce((obj, next: string, index, arr) => (index !== arr.length - 1 ? obj[next] || {} : obj[next]), record)
}
