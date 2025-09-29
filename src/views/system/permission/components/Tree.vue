<template>
  <div class="page">
    <div class="tree-title">
      <span>{{ title }}</span>
      <span class="operate">
        <slot name="operate"></slot>
      </span>
    </div>
    <el-tree class="default-tree" v-bind="$attrs" draggable default-expand-all node-key="id">
      <template #default="{ node, data }">
        <slot :node="node" :data="data"></slot>
      </template>
    </el-tree>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
$tree-title-height: 30px;
.page {
  min-width: 250px;
  width: fit-content;
  max-width: 400px;
}
.tree-title {
  height: $tree-title-height;
  line-height: $tree-title-height;
  font-size: 14px;
  color: #000000;
  border: 1px solid rgba(18, 18, 17, 0.1);
  background-color: #f0f0f0ff;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.default-tree {
  border: 1px solid #f0f0f0;
  height: calc(100% - $tree-title-height);
}
</style>
