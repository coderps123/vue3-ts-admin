<template>
  <el-header class="layout-header">
    <div class="avatar">
      <img src="@/assets/logo.png" alt="" />
    </div>
    <ul class="navs">
      <li :class="['nav-item', currentMainMenu.path === menu.path ? 'active' : '']" v-for="menu in menus" :key="menu.id" @click="handleItemClick(menu)">
        {{ menu.title }}
      </li>
    </ul>
    <div class="user-info">
      <div class="tool"></div>
      <div class="user"></div>
      <el-link :underline="false" type="primary" @click="handleLogout">退出</el-link>
    </div>
  </el-header>
</template>

<script setup lang="ts">
import { onMounted, computed, type PropType } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import type { Route } from '@/stores/types'
import { userStore } from '@/stores/user'
// import { logout } from '@/services/login'
import { jumpLogin, removeAccessToken } from '@/common/utils'

const router = useRouter()
const route = useRoute()

const props = defineProps({
  menus: {
    type: Array as PropType<Route[]>,
    default: () => []
  }
})

const emits = defineEmits(['handleMainMenuClick'])

const currentMainMenu = computed(() => props.menus.find(item => item.path === '/' + route.path.split('/').filter(item => item)[0]) || { path: '' })

function handleItemClick(item: Route) {
  router.push(item.path)
  // url路由跳转之后
  router.afterEach(() => {
    emits('handleMainMenuClick', item)
  })
}

onMounted(() => {
  emits('handleMainMenuClick', currentMainMenu.value)
})

async function handleLogout() {
  // const res = await logout()
  // if (res.success) {
  userStore().resetDetail()
  removeAccessToken()
  jumpLogin()
  location.reload()
  // }
}
</script>

<style scoped lang="scss">
.layout-header {
  background-color: #000000;
  color: #ffffff;
  display: flex;
  justify-content: space-between;

  .avatar {
    width: 192px;
    height: 40px;
    align-self: center;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .navs {
    margin-left: 40px;
    display: flex;
    height: 100%;
    flex: 1;

    .nav-item {
      height: 100%;
      padding: 0 10px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .nav-item:hover {
      background-color: rgba(148, 187, 249, 0.5);
    }
  }
}

.active {
  background-color: rgb(76, 182, 243, 0.5);
}
</style>
