import type { RouteRecordRaw } from 'vue-router'
import { redirect } from '@/config'

const constant: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    redirect,
    component: () => import('@/layout/index.vue'),
    children: []
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/Login.vue')
  },
  {
    path: '/404',
    component: () => import('@/views/error/404.vue')
  }
  // { // 这里逻辑需要调整
  //   path: '/:catchAll(.*)',
  //   redirect: '/404'
  // }
]

export default constant
