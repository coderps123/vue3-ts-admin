import { getRole, getPermission } from '@/services/system'

export const columns = [
  { label: '角色', prop: 'name' },
  { label: '角色标识', prop: 'code' },
  { label: '状态', prop: 'status' },
  { label: '描述', prop: 'remark' },
  { label: '创建时间', prop: 'createTime' },
  { label: '操作', width: '180px', scopedSlots: { customRender: 'operate' } }
]

export const searchConfigs = [
  { type: 'Const', key: 'tenantId', initValue: 1 },
  { type: 'Input', label: '请输入名称', key: 'name' },
  { type: 'NumberInput', label: '风险值大于', key: 'rangLg', min: 0, max: 100, step: 5 },
  { type: 'NumberInput', label: '风险值小于', key: 'rangLt', min: 0, max: 100, step: 5 },
  { type: 'Select', label: '请选择角色', key: 'roleId', data: [], api: { service: getRole, prop: 'data.rows', params: {} } },
  { type: 'Select', label: '请选择角色', multiple: true, key: 'roleId1', data: [], api: { service: getRole, prop: 'data.rows', params: {} } },
  { type: 'Select', label: '请选择角色', key: 'roleId2', data: [], api: { service: getRole, prop: 'data.rows', params: {} } },
  { type: 'Cascader', label: '请选择权限', key: 'permissionId', data: [], props: { label: 'title', value: 'id' }, api: { service: getPermission, prop: 'data.list', params: { type: 'all' } } },
  { type: 'DateTimeRange', label: '创建', key: 'time', initValue: [new Date(), new Date()] },
  { type: 'DateRange', label: '创建1', key: 'time1', initValue: [new Date(), new Date()] },
  { type: 'Date', label: '创建时间', key: 'time2', initValue: new Date() }
]
