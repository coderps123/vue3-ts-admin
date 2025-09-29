import router from '@/router'

const loginPath = '/login'

// 判断数据类型
export function getDataType<T>(value: T): string {
  return Object.prototype.toString.call(value).slice(8, -1).toLocaleLowerCase()
}

// 判断是否为空
export const isEmpty = (value: any): boolean => {
  // 假的数据集合为：[0, '', null, undefined, false]
  const blacklist = [0, '', null, undefined, false]
  return blacklist.includes(value)
}

// 跳转登录页
export const jumpLogin = () => {
  router.push({ path: loginPath })
}

// 深拷贝
export const deepClone = <T extends Array<T> | any>(obj: T): T => {
  // 如果为基本类型或者为函数或者为null直接返回
  if (typeof obj !== 'object' || typeof obj === 'function' || obj === null) return obj
  const result: T = obj instanceof Array ? ([] as T) : ({} as T)
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue // key值不在当前的对象上，而在原型上
    // 不需区分类型
    result[key] = deepClone(obj[key])
  }
  return result
}

// 防抖
// 在一定时间内只能触发一次响应，多次触发就会重新计时，一般用于输入框
// 先实现基本执行，在实现立即执行，最后整合两种方式。
export const debounce = (fun: Function, delay: number = 500, immediate: boolean = false): Function => {
  let timer: any = null
  return function (this: any, ...args: Array<any>) {
    if (timer) {
      clearTimeout(timer)
    } else {
      immediate && fun.apply(this, args)
    }
    timer = setTimeout(() => {
      if (!immediate) {
        fun.apply(this, args)
      } else {
        timer = null
      }
    }, delay)
  }
}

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

// 生成唯一值
export const getUuid = () => new Date().getTime() + Math.random().toString(16).slice(2)

// TimeRange --> time-range
export const transformSmailHump = str => str.replace(/([A-Z])/g, val => `-${val.toLocaleLowerCase()}`).slice(1)

// time-range --> TimeRange
export const transformLargeHump = str =>
  str
    .split('-')
    .map(item => item.charAt(0).toUpperCase() + item.slice(1))
    .join('')
