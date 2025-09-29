<template>
  <RenderCharts v-bind="props" :getOption="getOption" :noData="noData"></RenderCharts>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { props as commonProps } from '../../hooks/echarts/useEchart'
import { maxBy, minBy } from 'lodash'
import china from './china.json'
import echarts from '../core'

const props = defineProps({
  ...commonProps,
  theme: {
    type: String,
    default: '数据统计'
  }
})

function handleData() {
  let minValue: number = 0
  let maxValue: number = 0
  let total = props.data.reduce((prev: number, item: any) => (prev += item.value), 0)
  maxValue = Array.isArray(props.data) ? maxBy(props.data, obj => obj.value).value : 0
  minValue = Array.isArray(props.data) ? minBy(props.data, obj => obj.value).value : 0
  const series: any[] = [
    {
      type: 'map',
      zoom: 1.2,
      // roam: true, // 是否开启鼠标缩放和平移漫游
      map: 'china',
      emphasis: {
        label: {
          show: false
        }
      },
      data: props.data.map((item: any) => {
        return {
          name: item.key,
          value: item.value
        }
      })
    }
  ]
  const { fixed = 0 } = props.setting
  return {
    series,
    maxValue,
    minValue,
    total: total.toFixed(fixed)
  }
}
const noData = computed(() => !props.data.length)
function getOption() {
  echarts.registerMap('china', china as any)
  const { series = [], maxValue = 0, minValue = 0, total } = handleData()
  const { colors = ['#9cecfb', '#0052d4'], fixed = 0 } = props.setting
  const { unit = '', theme = '' } = props
  const option = {
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: (params: any) => {
        const { name, value = 0 } = params
        const resultValue = isNaN(value) ? 0 : value
        const result = `${theme}<br />总量: ${total}${unit}<br />${name}: ${resultValue}${unit}（${((resultValue / total) * 100).toFixed(fixed)}%）`
        return result
      }
    },
    visualMap: {
      min: minValue,
      max: maxValue,
      x: 'right',
      y: 'bottom',
      text: ['高', '低'],
      calculable: false,
      orient: 'vertical',
      inRange: {
        color: colors,
        symbolSize: [30, 100]
      }
    },
    series
  }
  return option
}
</script>

<style scoped lang="scss"></style>
