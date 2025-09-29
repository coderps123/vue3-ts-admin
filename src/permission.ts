import router from '@/router'
import { routerStore } from '@/stores/router'
import { userStore } from '@/stores/user'
import { getAccessToken } from '@/common/utils'

const whiteList = ['/login', '/screen', '/404', '/user']

router.beforeEach(async (to, from, next) => {
  const hasToken = getAccessToken()
  if (hasToken) {
    // 已经登录
    if (to.path === '/login') {
      // 跳转到 '/' 首页
      next({ path: '/' })
    } else {
      // 刷新页面时会重置routes
      if (routerStore().routes.length) {
        next()
      } else {
        try {
          // 获取当前用户详情信息
          await userStore().getDetail()
          // 获取路由权限
          await routerStore().getRoutes()

          next({ ...to, replace: true })
        } catch (error) {
          await userStore().resetDetail()
          await routerStore().resetRoutes()
          next('/login')
        }
      }
    }
  } else {
    // 没有登录
    if (whiteList.includes(to.path)) {
      // 在白名单内可以不携带token
      next()
    } else {
      // 不在白名单
      next(`/login?redirect=${to.path}`)
    }
    // next() // 暂时都放行
  }
})
