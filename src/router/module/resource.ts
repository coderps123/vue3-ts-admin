export default {
  ResourcePool: () => import('@/views/resource/Pool.vue'),
  EchartExample: () => import('@/views/resource/example/Echarts.vue'),
  ThreeJsExample: () => import('@/views/resource/example/ThreeJs.vue'),
  DownLoadExample: () => import('@/views/resource/example/Download.vue'),
  X6Example: () => import('@/views/resource/example/x6/index.vue'),
  Splitter: () => import('@/views/resource/components/Splitter.vue'),
  FormDesign: () => import('@/views/resource/form/design/Index.vue'),
  FormList: () => import('@/views/resource/form/list/Index.vue')
}
