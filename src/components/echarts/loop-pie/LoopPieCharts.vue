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
  },
  type: {
    type: String,
    // half 一半
    default: ''
  }
})

function handleData() {
  let total = 0
  const valueMap: any = {}
  const data: any[] = []
  const leftLegends: string[] = []
  const rightLegends: string[] = []
  props.data.forEach((item: any, index: number) => {
    const { key, value } = item
    if (index % 2 === 0) {
      // 左侧
      leftLegends.push(item.key)
    } else {
      // 右侧
      rightLegends.push(item.key)
    }
    valueMap[key] = value
    total += Number(value)
    data.push({
      name: key,
      value: value
    })
  })
  if (props.type === 'half') {
    data.push({
      value: total,
      itemStyle: {
        color: 'none',
        decal: {
          symbol: 'none'
        }
      },
      label: {
        show: false
      }
    })
  }
  const { fixed = 0 } = props.setting
  return {
    valueMap,
    data,
    total: total.toFixed(fixed),
    leftLegends,
    rightLegends
  }
}
function getLegendOptions(valueMap: any) {
  const { legendLength = 10, legend = {} } = props.setting
  const { unit = '' } = props
  const options: any = {
    top: '70%',
    icon: 'circle',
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
    }
  }
  return options
}
let commonRadius = ['55%', '70%']
let commonCenter = ['50%', '35%']
function getSeries() {
  const { series = {} } = props.setting
  const { theme, type = '' } = props
  if (type === 'half') {
    commonRadius = ['80%', '95%']
    commonCenter = ['50%', '55%']
  }
  return {
    name: theme,
    type: 'pie',
    radius: series.radius || commonRadius,
    avoidLabelOverlap: false,
    startAngle: type === 'half' ? 180 : 90,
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
    center: series.center || commonCenter
  }
}

const noData = computed(() => !props.data?.length)
function getOption() {
  const { total = 0, valueMap = {}, data, leftLegends = [], rightLegends = [] } = handleData()
  const { series = {}, colors = commonColors, title = {}, tooltip = {} } = props.setting
  const { unit, type = '' } = props
  const legendOptions = getLegendOptions(valueMap)
  const seriesOptions = getSeries()
  const option = {
    color: colors,
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: (params: any) => {
        const { seriesName = '', name = '', value = 0, percent = 0 } = params
        return `${seriesName}<br />${name}: ${value}${unit}（${type === 'half' ? percent * 2 : percent}%）`
      },
      ...tooltip
    },
    legend: [
      {
        ...legendOptions,
        data: leftLegends,
        left: 'left'
      },
      {
        ...legendOptions,
        data: rightLegends,
        left: 'right'
      }
    ],
    title: {
      text: `${total}${unit}`,
      subtext: '总数',
      left: (series.center && series.center[0]) || commonCenter[0],
      top: (series.center && series.center[1]) || commonCenter[1],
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
        ...seriesOptions,
        data,
        ...series
      }
    ]
  }
  return option
}
</script>

<style scoped lang="scss"></style>
