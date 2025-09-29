import type { EChartsType, LinearGradientObject } from 'echarts/core'
import { ref, unref, shallowRef, watch, onMounted, onUnmounted, nextTick } from 'vue'
import echarts from './echarts'
import { getUuid } from '@/common/utils'

export default function (props: any = {}, updateChart: Function) {
  const id = ref<string>('')
  id.value = props.id ? props.id : getUuid()

  // 此处规避echart错误，使用 shallowRef
  const chart = shallowRef<EChartsType | null>(null)
  // 容器节点
  const containerRef = ref<Element | null>(null)

  function initEchart() {
    const dom: HTMLElement | null = document.getElementById(unref(id))
    if (!dom) return
    if (!chart.value) {
      chart.value = echarts.init(dom)
    }
    updateChart()
  }

  function resize() {
    chart.value && chart.value.resize()
  }
  const resizeObServer = ref<ResizeObserver | null>(null)

  onMounted(() => {
    nextTick(() => {
      initEchart()
      // 1. 初始化ResizeObServer
      resizeObServer.value = new ResizeObserver(resize)
      // 2. 设置监听dom元素
      containerRef.value && resizeObServer.value.observe(containerRef.value)
    })
  })

  onUnmounted(() => {
    // 1. 销毁echarts
    if (chart.value) chart.value.dispose()
    // 2. 关闭ResizeObServer事件
    resizeObServer.value?.disconnect()
  })

  watch(
    () => [props.data, props.setting, props.options],
    () => {
      if (!chart.value) {
        nextTick(() => {
          initEchart()
        })
      } else {
        updateChart()
      }
    },
    {
      deep: true
    }
  )

  return {
    id,
    chart,
    containerRef
  }
}

export const props = {
  id: {
    type: String,
    default: ''
  },
  data: {
    type: Object as any,
    default: () => {}
  },
  options: {
    type: Object,
    default: () => {
      return {
        keys: [],
        values: []
      }
    }
  },
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '100%'
  },
  setting: {
    type: Object,
    default: () => {
      return {}
    }
  },
  unit: {
    type: String,
    default: ''
  }
}

// 线性渐变色
export function generateLinerColor(startColor: string, endColor: string): LinearGradientObject {
  return new echarts.graphic.LinearGradient(0, 0, 1, 1, [
    { offset: 0, color: startColor },
    { offset: 1, color: endColor }
  ])
}
