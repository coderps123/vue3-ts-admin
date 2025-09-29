import tableMap from './table'
import detailMap from './detail'
import echartMap from './echarts'
import splitterMap from './splitter'
import svgIconMap from './svg-icon'

const map = {
  ...tableMap,
  ...detailMap,
  ...echartMap,
  ...splitterMap,
  ...svgIconMap
}

function install(app: any) {
  for (const [key, component] of Object.entries(map)) {
    app.component(key, component)
  }
}

export default {
  install
}
