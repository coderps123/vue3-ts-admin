export const defaultConfigs = [
  { x: 0, y: 0, w: 6, h: 6, i: '平台概览', component: 'Overview', attrs: { data: {} }, api: 'getData', params: { type: 'overview' } },
  { x: 6, y: 0, w: 6, h: 6, i: '本月订单付费类型', component: 'PieCharts', attrs: { data: [], unit: '条' }, api: 'getData', params: { type: 'pie' } },
  { x: 0, y: 6, w: 6, h: 6, i: '消费总计', component: 'LineCharts', attrs: { data: {}, unit: '条' }, api: 'getData', params: { type: 'line' } },
  { x: 6, y: 6, w: 6, h: 12, i: '租户消费TOP5', component: 'BarCharts', attrs: { data: {}, unit: '条' }, api: 'getData', params: { type: 'bar' } },
  { x: 0, y: 12, w: 3, h: 6, i: '待处理事项', component: 'LoopPieCharts', attrs: { data: [], unit: '条' }, api: 'getData', params: { type: 'pie' } },
  { x: 3, y: 12, w: 3, h: 6, i: '订单总计', component: 'LoopPieCharts', attrs: { data: [], unit: '条' }, api: 'getData', params: { type: 'pie' } }
]
