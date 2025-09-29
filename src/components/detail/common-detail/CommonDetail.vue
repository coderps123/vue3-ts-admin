<template>
  <div class="common-detail">
    <div class="common-detail-header">
      <div class="back" @click="goBack">
        <el-icon><ArrowLeftBold /></el-icon>
        返回
      </div>
      <el-divider direction="vertical" />
      <div class="title">{{ title }}</div>
    </div>
    <el-row :gutter="20" class="main-warpper">
      <slot></slot>
    </el-row>
    <div class="common-detail-body" v-if="slots && slots['custom-render']">
      <el-card shadow="never" class="common-detail-body-card">
        <slot name="custom-render"></slot>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useSlots } from 'vue'
const emits = defineEmits(['goBack'])

defineProps({
  title: {
    type: String,
    default: ''
  },
  labelWidth: {
    type: String,
    default: '100px'
  }
})

const slots = useSlots()

function goBack() {
  emits('goBack')
}
</script>

<style scoped lang="scss">
.common-detail {
  position: absolute;
  z-index: 10;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #fff;
  margin: 4px;
  border: 1px solid #f0f0f0;
  .common-detail-header {
    display: flex;
    align-items: center;
    padding: 5px 10px;
    border-bottom: 1px solid #f0f0f0;
    .back {
      display: flex;
      align-items: center;
      cursor: pointer;
      color: var(--el-color-primary);
    }
    .el-divider {
      height: 2em;
    }
  }
  .main-warpper {
    padding: 10px;
  }
  .common-detail-body-card :deep(.el-card__body) {
    padding: 4px;
  }
}
</style>
