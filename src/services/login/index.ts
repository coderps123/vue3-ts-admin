import { getRefreshToken } from '@/common/utils'
import request from '@/request'

export const login = (params: any) => {
  return request.post('/api/v1/login', params)
}

export const logout = () => {
  return request.post('/api/v1/logout')
}

export const register = (params: any) => {
  return request.post('/api/v1/register', params)
}

export const refresh = (params: any) => {
  return request.post('/api/v1/refresh', params, { headers: { Authorization: `Bearer ${getRefreshToken()}` } })
}
