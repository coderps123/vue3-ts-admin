import { getRole } from '@/services/system'

// const statusMap: any = {
//   login: '登入',
//   logout: '登出'
// }

export const columns = [
  { type: 'selection', width: '50px' },
  { label: '用户名', prop: 'username', sortable: 'custom', scopedSlots: { customRender: 'name' } },
  { label: '所属角色', prop: 'roles', customRender: ({ val }) => val.map(item => item.name).join(',') },
  // { label: '登录状态', prop: 'status', customRender: (val: string | number) => statusMap[val] },
  // { label: '创建时间', prop: 'createTime' },
  { label: '描述', prop: 'remark' },
  { label: '这是默认不展示字段', prop: 'tim3e', checked: false },
  { label: '操作', scopedSlots: { customRender: 'operate' } }
]

export const searchConfigs = [
  { type: 'Const', key: 'tenantId', initValue: 1 },
  { type: 'Input', label: '请输入名称', key: 'name' },
  { type: 'NumberInput', label: '风险值大于', key: 'rangLg', min: 0, max: 100, step: 5 },
  { type: 'NumberInput', label: '风险值小于', key: 'rangLt', min: 0, max: 100, step: 5 },
  { type: 'Select', label: '请选择角色', key: 'roleId', data: [], api: { service: getRole, prop: 'data.rows', params: {} } },
  { type: 'Select', label: '请选择角色', multiple: true, key: 'roleId1', data: [], api: { service: getRole, prop: 'data.rows', params: {} } },
  { type: 'Select', label: '请选择角色', key: 'roleId2', data: [], api: { service: getRole, prop: 'data.rows', params: {} } }
  // { type: 'Cascader', label: '请选择权限', key: 'permissionId', data: [], props: { label: 'title', value: 'id' }, api: { service: getPermission, prop: 'data.list', params: { type: 'all' } } }
  // { type: 'DateTimeRange', label: '创建', key: 'time', initValue: [new Date(), new Date()] },
  // { type: 'DateRange', label: '创建1', key: 'time1', initValue: [new Date(), new Date()] },
  // { type: 'Date', label: '创建时间', key: 'time2', initValue: new Date() }
]
