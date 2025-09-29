export default {
  UserList: () => import('@/views/system/user/List.vue'),
  UserTest: () => import('@/views/system/user/Test.vue'),
  Tenant: () => import('@/views/system/Tenant.vue'),
  Role: () => import('@/views/system/role/Index.vue'),
  Permission: () => import('@/views/system/permission/index.vue'),
  DashboardConfig: () => import('@/views/system/dashboard/index.vue')
}
