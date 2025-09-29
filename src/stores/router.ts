import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCurrentUserPermission } from '@/services/system'
import type { Route } from './types'
import router, { routeMap } from '@/router'
import { resolvePath, removeAccessToken, isEmpty } from '@/common/utils'
import { urlToList } from './utils'

// 获取父路由
function getParent(url: string, routes: any[]): any {
  let res = null
  for (const route of routes) {
    const { path, component, children } = route
    if (path === url && component) {
      // 组件存在并且路径相同
      res = route
      break
    } else if (children && children.length) {
      res = getParent(url, children)
    }
  }
  return res
}

// 追加到routes中的路由列表
const resultRoutes: any[] = []

// 创建路由
function createRoute(route: any) {
  // 如果当前路由存在父路由(通过path匹配确定是否存在)并且父路由设置了component值，
  // 则表明这是个嵌套路由，在父路由的children添加当前路由
  // 如果不存在父路由则将当前路由追加到Home路由下
  // /system/user/list --> ['/system', '/system/user', '/system/user/list']
  // 前面两个都有可能作为当前路由的父路由
  const urlList = urlToList(route.path)
  const parentUrlList = urlList.slice(0, urlList.length - 1).reverse()
  let parent: any = null
  for (const url of parentUrlList) {
    parent = getParent(url, resultRoutes)
    if (parent) break
  }
  if (parent) {
    if (parent.children) {
      parent.children.push(route)
    } else {
      parent.children = [route]
    }
    router.addRoute(parent.name, route)
  } else {
    resultRoutes.push(route)
    router.addRoute('Home', route)
    // router.addRoute({ path: '/:catchAll(.*)', redirect: '/404' })
  }
}

// 处理异步加载路由
function handleAsyncRouer(routes: Route[] = [], basePath: string = '/'): Route[] {
  return routes.map(route => {
    const { children = [], path = '', component = '', redirect = '', name = '', params = '', buttons = '', visible } = route
    // 路由参数 + 按钮权限
    const paramsObj: any = {
      routerParams: {},
      buttonParams: {}
    }
    // params: '[{key:'type',value:'type1'}]'
    if (!isEmpty(params)) {
      JSON.parse(params).forEach(({ key, value }: any) => {
        paramsObj.routerParams[key] = value
      })
    }
    if (!isEmpty(buttons)) {
      JSON.parse(buttons).forEach(({ key, label, roleCodes }: any) => {
        paramsObj.buttonParams[key] = {
          label,
          roleCodes
        }
      })
    }
    if (component || redirect) {
      createRoute({
        path: resolvePath(basePath, path),
        component: component && routeMap[component],
        name,
        redirect: redirect && resolvePath(resolvePath(basePath, path), redirect), // 需要拼接
        // props会将内部值传递给当前组件的props中
        props: () => paramsObj
      })
    }
    return {
      ...route,
      visible: !isEmpty(visible),
      path: resolvePath(basePath, path),
      component,
      redirect: redirect && resolvePath(resolvePath(basePath, path), redirect),
      children: handleAsyncRouer(children, resolvePath(basePath, path))
    }
  })
}

export const routerStore = defineStore('router', () => {
  const routes = ref<Route[]>([])

  async function getRoutes() {
    const res = await getCurrentUserPermission({})
    if (res.success) {
      // routes 树形路由数据
      routes.value = handleAsyncRouer(res.data)
      console.log(routes.value)
    }

    setTimeout(() => {
      console.log(router.getRoutes())
    })
  }

  function resetRoutes() {
    routes.value = []
    removeAccessToken()
  }

  return { routes, getRoutes, resetRoutes }
})
