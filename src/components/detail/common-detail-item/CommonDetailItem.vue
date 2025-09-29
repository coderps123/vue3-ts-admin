<template>
  <el-col :span="span" class="common-detail-item">
    <span class="item-label">{{ label }}:</span>
    <el-tooltip effect="dark" placement="bottom" :show-after="800">
      <template #content>
        <slot></slot>
      </template>
      <div class="item-value">
        <slot></slot>
      </div>
    </el-tooltip>
  </el-col>
</template>

<script setup lang="ts">
defineProps({
  label: {
    type: String,
    default: ''
  },
  span: {
    type: Number,
    default: 8
  }
})
</script>

<style scoped lang="scss">
.common-detail-item {
  display: flex;
  margin: 4px 0;
  .item-label {
    width: 120px;
    margin-right: 10px;
  }
  .item-value {
    flex: 1;
  }
  .item-label,
  .item-value {
    text-overflow: ellipsis;
    overflow: hidden;
    word-break: break-all;
    white-space: nowrap;
  }
}
</style>
