import { AccessToken, RefreshToken } from '@/config'
import { routerStore } from '@/stores/router'
import { jumpLogin } from './util'
import { refresh } from '@/services/login'

export const setAccessToken = (value: string) => {
  window.localStorage.setItem(AccessToken, value)
}

export const getAccessToken = () => {
  return window.localStorage.getItem(AccessToken)
}

export const removeAccessToken = () => {
  window.localStorage.removeItem(AccessToken)
}

export const setRefreshToken = (value: string) => {
  window.localStorage.setItem(RefreshToken, value)
}

export const getRefreshToken = () => {
  return window.localStorage.getItem(RefreshToken)
}

export const removeRefreshToken = () => {
  window.localStorage.removeItem(RefreshToken)
}

export const refreshTokenErrorCallback = () => {
  // 刷新失败，需要重新登录
  removeAccessToken()
  removeRefreshToken()

  // 清除路由， 如果不清空，无法跳转，原因：跳到/login，又会跳到 / 然后重定向
  routerStore().resetRoutes()
  jumpLogin()
}

export const refreshToken = async () => {
  try {
    const res = await refresh({})
    if (res.success) {
      const { accessToken, refreshToken } = res.data
      setAccessToken(accessToken)
      setRefreshToken(refreshToken)
    } else {
      console.log('refreshTokenErrorCallback')
      refreshTokenErrorCallback()
    }
  } catch (error) {
    console.log('refresh 出错了')

    // 刷新失败，需要重新登录
    refreshTokenErrorCallback()
  }
}
