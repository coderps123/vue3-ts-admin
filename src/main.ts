import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import './assets/main.css'
import '@/common/style/index.scss'

import './permission'

const app = createApp(App)

import component from '@/components'
component.install(app)

import VueGridLayout from 'vue-grid-layout'

import icon from '@/icons'
icon.install(app)

app.use(createPinia())
app.use(router)
app.use(VueGridLayout)
app.use(ElementPlus)

app.mount('#app')
