<template>
  <el-container class="layout-container">
    <Header :menus="mainMenus" @handleMainMenuClick="handleMainMenuClick"></Header>
    <el-container>
      <Aside :menus="asideRoutes" v-if="asideRoutes.length"></Aside>
      <el-main class="main-container">
        <TagView v-if="asideRoutes.length" :tags="tags" @handleTagClick="handleTagClick"></TagView>
        <el-scrollbar :wrap-style="{ height: 'calc(100% - 46px)' }" :view-style="{ height: '100%' }">
          <div class="main-view-container">
            <router-view class="main-view"></router-view>
          </div>
        </el-scrollbar>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { routerStore } from '@/stores/router'
import { tagStore } from '@/stores/tags'
import type { Route } from '@/stores/types'
import components from './components'
import { useRoute } from 'vue-router'

const route = useRoute()

const { Header, Aside, TagView } = components

const mainMenus = computed(() => routerStore().routes.filter(item => item.visible))

const asideRoutes = ref<Route[]>([])

const getChild = (route: Route) => mainMenus.value.find(item => item.id === route.id)?.children || []

// 找到当前菜单项, 并设置tagviews
function findMenuItem(list: Route[]) {
  for (const item of list) {
    const { path, children, title } = item
    if (path === route.path) {
      return tagStore().addTag({ title, path })
    }
    if (children && children.length) {
      findMenuItem(children)
    }
  }
}

function handleMainMenuClick(routeItem: Route) {
  asideRoutes.value = getChild(routeItem)
  findMenuItem(asideRoutes.value)
}

function handleTagClick(path: string) {
  const routeItem = mainMenus.value.find(item => item.path === '/' + path.split('/').filter(item => item)[0]) as Route
  asideRoutes.value = getChild(routeItem)
}

const tags = computed(() => tagStore().tags)
</script>

<style scoped lang="scss">
$headerHeight: 60px;
$tagViewHeight: 46px;

.layout-container {
  width: 100%;
  height: 100%;
  flex-direction: column;
}
.main-container {
  padding: 0;
  margin: 0;
  overflow: hidden;
  height: calc(100vh - $headerHeight) !important;
  .main-view-container {
    height: 100% !important;
    padding: 10px !important;
  }
}
.main-view {
  height: 100% !important;
  background-color: #fff;
}
</style>
