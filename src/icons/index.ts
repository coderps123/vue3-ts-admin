import 'virtual:svg-icons-register'
// import ids from 'virtual:svg-icons-names' // 获取所有 SymbolId
// console.log(ids);

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

function install(app) {
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }
}

export default {
  install
}
