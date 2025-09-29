import request from '@/request'

export const getRole = (params: any) => {
  return request.get('/api/v1/role', { params })
}

export const createRole = (params: any) => {
  return request.post('/api/v1/role', params)
}

export const modifyRole = (params: any) => {
  return request.patch(`/api/v1/role/${params.id}`, params)
}

export const removeRole = (id: number) => {
  return request.delete(`/api/v1/role/${id}`)
}

export const modifyPermissionByRole = (params: any) => {
  return request.patch(`/api/v1/role/${params.id}/permissions`, params)
}
