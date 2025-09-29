<template>
  <RenderCharts v-bind="props" :getOption="getOption" :noData="noData"></RenderCharts>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { commonLinerColors, commonGrid } from '../defaultSetting'
import { props as commonProps, generateLinerColor } from '../../hooks/echarts/useEchart'

const props = defineProps({
  ...commonProps,
  theme: {
    type: String,
    default: '数据统计'
  }
})

function handleData() {
  const series: any[] = []
  const legends: string[] = []
  const { keys = [], values = [] } = props.data
  values.forEach((item: any) => {
    const { name, data } = item
    legends.push(name)
    series.push({
      name,
      type: 'bar',
      barMaxWidth: 30,
      label: {
        show: !(values.length > 1),
        position: 'right',
        color: '#333'
      },
      data
    })
  })
  return {
    keys,
    series,
    legends
  }
}

const noData = computed(() => !props.data?.keys?.length)
function getOption() {
  const { series = [], legends = [], keys = [] } = handleData()
  const { legend = {}, linerColors = commonLinerColors, colors: customColors, grid = {}, tooltip = {}, xAxis = {}, yAxis = {} } = props.setting
  const colors = customColors || (linerColors && linerColors.map((item: string[]) => generateLinerColor(item[1], item[0])))
  const option = {
    grid: {
      ...commonGrid,
      ...grid
    },
    color: colors,
    legend: {
      data: legends,
      type: 'scroll',
      width: '70%',
      ...legend
    },
    tooltip: {
      trigger: 'axis',
      confine: true,
      ...tooltip
    },
    xAxis: [
      {
        type: 'value',
        name: props.unit,
        axisTick: {
          alignWithLabel: true
        },
        ...xAxis
      }
    ],
    yAxis: [
      {
        type: 'category',
        data: keys.map((item: string) => {
          return item.replace(' ', '\n')
        }),
        ...yAxis
      }
    ],
    series
  }
  return option
}
</script>

<style scoped lang="scss"></style>
