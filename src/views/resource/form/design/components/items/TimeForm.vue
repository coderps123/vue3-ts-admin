<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <el-form-item label="默认值">
      <el-input v-model="activeData.defaultValue" placeholder="请输入默认值" />
    </el-form-item>
    <el-form-item label="组件宽度">
      <el-input v-model="activeData.style.width" placeholder="请输入组件宽度" clearable />
    </el-form-item>
    <el-form-item label="时间段">
      <el-input v-model="activeData['picker-options'].selectableRange" placeholder="00:00:00-23:59:59" />
    </el-form-item>
    <el-form-item label="时间格式">
      <el-input v-model="activeData.format" placeholder="HH:mm:ss" />
    </el-form-item>
    <el-form-item label="值格式">
      <el-input v-model="activeData['value-format']" placeholder="HH:mm:ss" />
    </el-form-item>

    <el-form-item label="可清空">
      <el-switch v-model="activeData.clearable" />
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
