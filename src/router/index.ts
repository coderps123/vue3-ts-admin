import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/layout/index.vue'
import systemRoutes from './module/system'
import ResourceRoutes from './module/resource'
import constant from './module/constant'

export const routeMap: any = {
  Home,
  ...systemRoutes,
  ...ResourceRoutes
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constant
})

export default router
