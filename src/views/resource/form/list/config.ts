export const columns = [
  { label: '表单名称', prop: 'name' },
  { label: '描述', prop: 'remark' },
  { label: '创建时间', prop: 'createTime' },
  { label: '更新时间', prop: 'updateTime' },
  { label: '操作', scopedSlots: { customRender: 'operate' }, width: '160px' }
]

export const searchConfigs = [{ type: 'Input', label: '请输入表单名称', key: 'name' }]
