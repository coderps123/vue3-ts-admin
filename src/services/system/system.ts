import request from '@/request'

// 获取首页配置
export const getDashboardConfigs = (params: any) => {
  return request.get('/api/v1/system', { params })
}

// 修改首页配置
export const modifyDashboardConfigs = (params: any) => {
  return request.put('/api/v1/system', params)
}

// 测试数据
export const getData = (params: any) => {
  return request.get('/api/v1/data', { params })
}
