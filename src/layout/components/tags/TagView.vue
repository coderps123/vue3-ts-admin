<template>
  <el-scrollbar>
    <span :class="['tag-item', 'ml-4', 'mr-4', item.path === route.path ? 'active' : '']" v-for="item in tags" :key="item.path" @click="handleClick(item.path)"
      >{{ item.title }}
      <el-icon @click="handleClose(item.path)"><Close /></el-icon>
    </span>
  </el-scrollbar>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { tagStore } from '@/stores/tags'
import type { ITag } from './types'

const router = useRouter()
const route = useRoute()

defineProps({
  tags: {
    type: Array as PropType<ITag[]>,
    default: () => []
  }
})

const emits = defineEmits(['handleTagClick'])

function handleClick(path: string) {
  router.push(path)
  // url路由跳转之后
  router.afterEach(() => {
    emits('handleTagClick', path)
  })
}

function handleClose(path: string) {
  tagStore().removeTag(path)
}
</script>

<style scoped lang="scss">
.el-scrollbar {
  height: fit-content;
  border-bottom: 1px solid #f0f0f0;
  padding: 10px 0;
}
.tag-item {
  display: inline-flex;
  align-items: center;
  border: 1px solid #d8dce5;
  color: #495060;
  height: 26px;
  line-height: 26px;
  font-size: 12px;
  padding: 0 10px;
  border-radius: 2px;
  cursor: pointer;
  .el-icon {
    margin-left: 4px;
    border-radius: 50px;
    width: 16px;
    height: 16px;
    &:hover {
      background-color: #b4bccc;
      color: #ffffff;
    }
  }
}
.active {
  background-color: #409eff;
  color: #ffffff;
}
</style>
