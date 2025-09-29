<template>
  <el-progress type="dashboard" :percentage="percentage">
    <template #default="{ percentage }">
      <span class="percentage-value">{{ percentage }}%</span>
    </template>
  </el-progress>
</template>

<script lang="ts" setup>
import { ref, inject, onMounted } from 'vue'

const getNode = inject<any>('getNode')

const percentage = ref<number>(20)

onMounted(() => {
  const node = getNode()
  const timer = setInterval(() => {
    if (percentage.value >= 80) {
      clearInterval(timer)
    } else {
      percentage.value += 10
    }
  }, 1000)
  console.log(node)
})
</script>

<style scoped lang="scss">
.el-progress,
::v-deep .el-progress-circle {
  width: 100% !important;
  height: 100% !important;
}
.el-progress {
  border: 1px solid #96c2f1;
  padding: 4px;
}
</style>
