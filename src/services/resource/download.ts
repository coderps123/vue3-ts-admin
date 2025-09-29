import { download } from '@/request'

export const downloadExcel = (params: any) => {
  return download.post('/api/v1/service/download/excel', params)
}

export const downloadDocs = (params: any) => {
  return download.post('/api/v1/service/download/rtf', params)
}

export const downloadPng = (params: any) => {
  return download.post('/api/v1/service/download/png', params)
}
