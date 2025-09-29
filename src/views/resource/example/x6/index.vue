<template>
  <div class="view-container">
    <div class="graph-warpper flex-row">
      <div ref="stencilRef" class="stencil"></div>
      <div ref="graphRef" class="graph"></div>
    </div>
    <TeleportContainer />
    <Tools v-if="graph" :graph="graph" @handleToolEmit="handleToolEmit"></Tools>
  </div>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import useGraph from './hooks/useGraph'
import components from './components'

const { Tools } = components

const { graph, graphRef, stencilRef, TeleportContainer } = useGraph()

// tools
function handleToolEmit(key) {
  console.log(key)
}

onMounted(() => {
  graph.value.addNode({
    x: 200,
    y: 160,
    shape: 'custom-node'
  })
  graph.value.addNode({
    shape: 'custom-vue-node',
    x: 100,
    y: 60
  })
})
</script>

<style scoped lang="scss">
.graph-warpper {
  height: 100%;
  .stencil {
    height: 100%;
    min-width: 190px;
    margin-right: 10px;
  }
  .graph {
    width: 100%;
    height: 100%;
    flex: 1;
    border: 1px solid #f0f0f0;
  }
}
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
