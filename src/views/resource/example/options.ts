import { commonGrid, commonLinerColors } from '@/components/echarts/defaultSetting'
import { generateLinerColor } from '@/components/hooks/echarts/useEchart'

const colors = commonLinerColors && commonLinerColors.map((item: string[]) => generateLinerColor(item[0], item[1]))

export const lineOptions = {
  grid: {
    ...commonGrid
  },
  color: colors,
  legend: {
    data: [],
    type: 'scroll',
    width: '70%'
  },
  tooltip: {
    trigger: 'axis',
    confine: true
  },
  xAxis: [
    {
      type: 'category',
      boundaryGap: false,
      data: []
    }
  ],
  yAxis: [
    {
      type: 'value',
      name: '个'
    }
  ],
  series: []
}
