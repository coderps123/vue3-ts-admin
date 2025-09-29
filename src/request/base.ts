import axios from 'axios'
//引入nprogress 进度条插件
import NProgress from 'nprogress'
// 引入进度条样式
import 'nprogress/nprogress.css'
import type { AxiosRequestConfig, AxiosInstance } from 'axios'
import { ElNotification, ElMessage } from 'element-plus'
import { getAccessToken, isEmpty, jumpLogin, refreshToken, refreshTokenErrorCallback } from '@/common/utils'

export const createAxiosByinterceptors = (config: AxiosRequestConfig): AxiosInstance => {
  const instance = axios.create({
    timeout: 20 * 1 * 1000, //超时配置
    withCredentials: true, //跨域携带cookie
    ...config // 自定义配置覆盖基本配置
  })

  // 添加请求拦截器
  instance.interceptors.request.use(
    (config: any) => {
      // 在发送请求之前做些什么
      // console.log('config:', config)
      if (getAccessToken() && isEmpty(config.headers.Authorization)) {
        config.headers.Authorization = `Bearer ${getAccessToken()}`
      }
      if (config.method === 'get') {
        config.url = `${config.url}?t=${new Date().getTime()}`
      }
      NProgress.start()
      return config
    },
    error => {
      // 对请求错误做些什么
      return Promise.reject(error)
    }
  )

  // 添加响应拦截器
  instance.interceptors.response.use(
    response => {
      // 对响应数据做点什么
      // 区分正常接口和下载接口
      if (response.config.responseType === 'json') {
        const { code, message } = response.data
        NProgress.done()
        if (code === 200) return response.data
        else if (code === 401) {
          jumpLogin()
        } else {
          ElMessage.error(message)
          ElNotification({
            title: 'title',
            message,
            type: 'error'
          })
          return Promise.reject(response.data)
        }
      } else {
        NProgress.done()
        return {
          code: 200,
          data: response.data,
          message: '文件下载成功',
          success: true
        }
      }
    },
    async error => {
      // 对响应错误做点什么
      console.log('error:', error)
      if (error.response) {
        if (error.response.status === 401) {
          if (error.response.headers.refresh_token_expired) {
            // 刷新token过期，需要重新登录
            refreshTokenErrorCallback()
          } else {
            await refreshToken()
            // 换新的token后再次发起请求。重试原请求
            error.config.headers.Authorization = `Bearer ${getAccessToken()}`
            return axios.request(error.config)
          }
        }
      }
      ElNotification({
        title: 'title',
        message: error?.response?.data?.message || '服务端异常',
        type: 'error'
      })
      NProgress.done()
      return Promise.reject(error)
    }
  )
  return instance
}

const request = createAxiosByinterceptors({
  responseType: 'json'
}) as any

export default request
