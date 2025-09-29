import request from '@/request'

export const getUser = (params: any) => {
  return request.get('/api/v1/user', { params })
}

export const getDetail = () => {
  return request.get('/api/v1/user/info')
}

export const createUser = (params: any) => {
  return request.post('/api/v1/user', params)
}

export const modifyUser = (params: any) => {
  return request.patch(`/api/v1/user/${params.id}`, params)
}

export const removeUser = (id: number) => {
  return request.delete(`/api/v1/user/${id}`)
}
