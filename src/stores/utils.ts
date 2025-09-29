// /system/user/list --> ['/system', '/system/user', '/system/user/list']
export const urlToList = (url: string): string[] => {
  const list = url.split('/').filter(item => item)
  return list.map((item, index) => {
    return `/${list.slice(0, index + 1).join('/')}`
  })
}
