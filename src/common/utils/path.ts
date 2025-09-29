// 拼接路径
// /system /user/user1 --> /system/user/user1
export const resolvePath = (basePath: string, routePath: string): string => {
  const basePathArr = basePath.split('/')
  const routePathArr = routePath.split('/')
  const res = [...basePathArr, ...routePathArr].filter(item => item)
  return `/${res.join('/')}`
}

// 获取 assets/images 下的静态图片
export const getAssetsImage = (path: string) => {
  return new URL(resolvePath('src/assets/images/', path), import.meta.url)
}
