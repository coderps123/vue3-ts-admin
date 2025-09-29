<template>
  <el-aside width="200px">
    <Menu :default-active="$route.path" class="el-menu-vertical-demo" :collapse="isCollapse" :data="menus" @onMenuItemClick="handleMenuItemClick"></Menu>
    <el-icon class="icon" @click="handleCollapse">
      <DArrowLeft v-if="!isCollapse" />
      <DArrowRight v-else />
    </el-icon>
  </el-aside>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
import Menu from './components/Menu'
import type { Route } from '@/stores/types'
import { useRouter } from 'vue-router'
import { tagStore } from '@/stores/tags'

const router = useRouter()

defineProps({
  menus: {
    type: Array as PropType<Route[]>,
    default: () => []
  }
})

const isCollapse = ref(false)

function handleMenuItemClick(event: any, route: any) {
  const { title, path } = route
  tagStore().addTag({ title, path })
  router.push(path)
}

function handleCollapse() {
  isCollapse.value = !isCollapse.value
}
</script>

<style scoped lang="scss">
.el-menu-vertical-demo {
  height: 100%;
}
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
}
.el-aside {
  position: relative;
  width: auto;
  .icon {
    position: absolute;
    top: 50%;
    right: -9px;
    font-size: 18px;
    transform: translateX(-50%);
    cursor: pointer;
  }
}
</style>
