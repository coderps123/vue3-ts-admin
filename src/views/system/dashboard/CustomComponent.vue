<template>
  <div class="grid-item__header">
    <span class="title">{{ currentItem.i }}</span>
    <span v-if="!readonly">
      <el-link :underline="false" type="primary">编辑</el-link>
      <el-divider direction="vertical" />
      <el-link :underline="false" type="primary" @click="handleDelete(currentItem.i)">删除</el-link>
    </span>
  </div>
  <component :is="currentItem.component" v-bind="currentItem.attrs" class="vue-grid-item__content"></component>
</template>

<script lang="ts">
import Overview from './components/Overview.vue'
import { ref, defineComponent } from 'vue'
import { getData } from '@/services/system'
import { deepClone } from '@/common/utils'

const methodeMap = {
  getData
}
export default defineComponent({
  components: {
    Overview
  },
  emits: ['handleDelete'],
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    readonly: {
      type: Boolean,
      default: false
    }
  },
  setup(props, context) {
    const currentItem = ref(deepClone(props.item))
    async function init() {
      const { api = '', params = {} } = props.item
      // 异步http请求
      const res = await methodeMap[api](params)
      if (res.success) {
        currentItem.value.attrs.data = res.data
      }
    }
    init()

    function handleDelete(i: string) {
      context.emit('handleDelete', i)
    }
    return {
      currentItem,
      handleDelete
    }
  }
})
</script>

<style lang="scss" scoped>
.grid-item__header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  .title {
    font-weight: bold;
  }
}
.vue-grid-item__content {
  height: calc(100% - 10px - 20px) !important;
}
</style>
