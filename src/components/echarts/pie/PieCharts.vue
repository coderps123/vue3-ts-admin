<template>
  <RenderCharts v-bind="props" :getOption="getOption" :noData="noData"></RenderCharts>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { commonColors } from '../defaultSetting'
import { props as commonProps } from '../../hooks/echarts/useEchart'

const props = defineProps({
  ...commonProps,
  theme: {
    type: String,
    default: '数据统计'
  }
})

function handleData() {
  let total = 0
  const valueMap: any = {}
  const data: any[] = []
  props.data.forEach((item: any) => {
    const { key, value } = item
    valueMap[key] = value
    total += Number(value)
    data.push({
      name: key,
      value: value
    })
  })
  const { fixed = 0 } = props.setting
  return {
    valueMap,
    data,
    total: total.toFixed(fixed)
  }
}

const noData = computed(() => !props.data?.length)
function getOption() {
  const { total = 0, valueMap = {}, data } = handleData()
  const { series = {}, colors = commonColors, legend = {}, title = {}, tooltip = {}, legendLength = 10 } = props.setting
  const { theme, unit } = props
  const option = {
    color: colors,
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: (params: any) => {
        const { seriesName = '', name = '', value = 0, percent = 0 } = params
        return `${seriesName}<br />${name}: ${value}${unit}（${percent}%）`
      },
      ...tooltip
    },
    legend: {
      top: 'middle',
      left: 'right',
      orient: 'vertical',
      type: 'scroll',
      formatter: (name: string) => {
        const resultName = name.substring(0, legendLength) + `${name.length > legendLength ? '...' : ''}`
        return `{name|${resultName}}{count|${valueMap[name]}${unit || ''}}`
      },
      textStyle: {
        rich: {
          name: {
            align: 'left',
            color: '#666',
            width: legend.nameWidth || 50
          },
          count: {
            align: 'right',
            color: '#7e7e7e',
            width: legend.countWidth || 50,
            fontWeight: 600
          }
        }
      },
      ...legend
    },
    title: {
      text: `${total}${unit}`,
      subtext: '总数',
      left: (series.center && series.center[0]) || '30%',
      top: '50%',
      textStyle: {
        fontSize: 20,
        color: '#454c5c',
        align: 'center'
      },
      padding: [0, 0, 5, 0],
      subtextStyle: {
        fontFamily: '微软雅黑',
        fontSize: 14,
        color: '#6c7a89',
        align: 'center'
      },
      textAlign: 'center',
      textVerticalAlign: 'middle',
      itemGap: 0,
      ...title
    },
    series: [
      {
        name: theme,
        type: 'pie',
        radius: series.radius || ['65%', '85%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#fff',
          borderWidth: 1
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: false
          }
        },
        center: series.center || ['30%', '50%'],
        data,
        ...series
      }
    ]
  }
  return option
}
</script>

<style scoped lang="scss"></style>
