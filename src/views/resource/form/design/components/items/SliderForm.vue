<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <el-form-item label="默认值">
      <el-input v-model="activeData.defaultValue" placeholder="请输入默认值" />
    </el-form-item>
    <el-form-item label="最小值">
      <el-input-number v-model="activeData.min" :min="0" />
    </el-form-item>
    <el-form-item label="最大值">
      <el-input-number v-model="activeData.max" :min="0" />
    </el-form-item>
    <el-form-item label="步数">
      <el-input-number v-model="activeData.step" :min="1" />
    </el-form-item>
    <el-form-item label="离散值">
      <el-switch v-model="activeData['show-stops']" />
    </el-form-item>
  </CommonItemForm>
</template>

<script setup lang="ts">
import CommonItemForm from '../CommonItemForm.vue'

defineProps({
  activeData: {
    type: Object,
    default: () => {}
  }
})
</script>
<style scoped lang="scss"></style>
