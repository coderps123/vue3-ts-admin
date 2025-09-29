import request from '@/request'

export const getForm = (params: any) => {
  return request.get('/api/v1/form', { params })
}

export const getFormDetail = (id: number | string) => {
  return request.get(`/api/v1/form/${id}`)
}

export const createForm = (data: any) => {
  return request.post('/api/v1/form', data)
}

export const updateFrom = (data: any) => {
  return request.put(`/api/v1/form/${data.id}`, data)
}

export const removeForm = (id: number) => {
  return request.delete(`/api/v1/form/${id}`)
}
