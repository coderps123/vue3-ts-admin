<template>
  <div class="tools">
    <el-icon v-for="item in tools" :key="item" @click="hanldeClick(item)">
      <component :is="item"></component>
    </el-icon>
  </div>
</template>

<script lang="ts" setup>
import { defineEmits } from 'vue'
import { Export } from '@antv/x6-plugin-export'

const props = defineProps({
  graph: {
    type: Object,
    default: () => {},
    required: true
  }
})

const emits = defineEmits(['handleToolEmit'])

const tools = ['ZoomIn', 'ZoomOut', 'Aim', 'FullScreen', 'Download']

props.graph.use(new Export())
function hanldeClick(item: string) {
  switch (item) {
    case 'ZoomIn':
      props.graph.zoom(0.2)
      break
    case 'ZoomOut':
      props.graph.zoom(-0.2)
      break
    case 'Aim':
      props.graph.centerContent()
      break
    case 'FullScreen':
      props.graph.zoomToFit({ maxScale: 1 })
      break
    case 'Download':
      props.graph.exportPNG()
      break
    default:
      break
  }
  emits('handleToolEmit', item)
}

// graph.use(new Export());
</script>

<style scoped lang="scss">
.tools {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 999;

  margin-top: 6px;
  margin-right: 6px;
  .el-icon {
    font-size: 18px;
    cursor: pointer;
    margin-left: 10px;
  }
}
</style>
