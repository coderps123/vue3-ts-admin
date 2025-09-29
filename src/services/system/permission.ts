import request from '@/request'

export const getPermission = (params: any) => {
  return request.get('/api/v1/permission', { params })
  // return new Promise((resolve, reject) => {
  //   setTimeout(() => {
  //     resolve({
  //       success: true,
  //       code: 200,
  //       data: {
  //         list: [
  //           {
  //             id: 1,
  //             title: '系统管理',
  //             name: '',
  //             path: 'system',
  //             icon: '',
  //             sort: 1,
  //             parentId: 0,
  //             visible: true,
  //             redirect: 'user',
  //             children: [
  //               {
  //                 id: 2,
  //                 title: '用户管理',
  //                 name: '',
  //                 path: 'user',
  //                 icon: '',
  //                 sort: 2,
  //                 parentId: 1,
  //                 visible: true,
  //                 component: 'UserList'
  //               },
  //               {
  //                 id: 3,
  //                 title: '角色管理',
  //                 name: '',
  //                 path: 'role',
  //                 icon: '',
  //                 sort: 2,
  //                 parentId: 1,
  //                 visible: true,
  //                 component: 'Role'
  //               },
  //               {
  //                 id: 4,
  //                 title: '菜单管理',
  //                 name: '',
  //                 path: 'permission',
  //                 icon: '',
  //                 sort: 2,
  //                 parentId: 1,
  //                 visible: true,
  //                 component: 'Permission'
  //               },
  //               {
  //                 id: 44,
  //                 title: '首页设计器',
  //                 name: '',
  //                 path: 'dashboard_config',
  //                 icon: '',
  //                 sort: 2,
  //                 parentId: 1,
  //                 visible: true,
  //                 component: 'DashboardConfig'
  //               }
  //             ]
  //           },
  //           {
  //             id: 6,
  //             title: '资源管理',
  //             name: '',
  //             path: 'resource',
  //             icon: '',
  //             sort: 3,
  //             parentId: 0,
  //             visible: true,
  //             redirect: 'form_list',
  //             children: [
  //               {
  //                 id: 7,
  //                 title: '资源池',
  //                 name: '',
  //                 path: 'pool',
  //                 icon: '',
  //                 sort: 4,
  //                 parentId: 6,
  //                 visible: true,
  //                 component: 'ResourcePool'
  //               },
  //               {
  //                 id: 8,
  //                 title: '图表组件示例',
  //                 name: '',
  //                 path: 'echarts',
  //                 icon: '',
  //                 sort: 4,
  //                 parentId: 6,
  //                 visible: true,
  //                 component: 'EchartExample'
  //               },
  //               {
  //                 id: 9,
  //                 title: 'X6图形库示例',
  //                 name: '',
  //                 path: 'x6',
  //                 icon: '',
  //                 sort: 4,
  //                 parentId: 6,
  //                 visible: true,
  //                 component: 'X6Example'
  //               },
  //               {
  //                 id: 10,
  //                 title: '分隔组件示例',
  //                 name: '',
  //                 path: 'splitter',
  //                 icon: '',
  //                 sort: 4,
  //                 parentId: 6,
  //                 visible: true,
  //                 component: 'Splitter'
  //               },
  //               {
  //                 id: 11,
  //                 title: '表单设计器',
  //                 name: '',
  //                 path: 'form_design',
  //                 icon: '',
  //                 sort: 4,
  //                 parentId: 6,
  //                 visible: true,
  //                 component: 'FormDesign'
  //               },
  //               {
  //                 id: 12,
  //                 title: '表单列表',
  //                 name: '',
  //                 path: 'form_list',
  //                 icon: '',
  //                 sort: 4,
  //                 parentId: 6,
  //                 visible: true,
  //                 component: 'FormList'
  //               }
  //             ],
  //             component: ''
  //           }
  //         ]
  //       }
  //     })
  //   })
  // })
}

export const getCurrentUserPermission = (params: any) => {
  return request.get('/api/v1/permission/current_user', params)
}
export const createPermission = (params: any) => {
  return request.post('/api/v1/permission', params)
}

export const modifyPermission = (params: any) => {
  return request.put('/api/v1/permission', params)
}

export const deletePermission = (id: number) => {
  return request.delete(`/api/v1/permission/${id}`)
}
