<template>
  <el-form label-width="85px">
    <!-- 基本信息 -->
    <el-divider content-position="left">基本属性</el-divider>
    <el-form-item label="字段名">
      <el-input v-model="activeData.vModel" placeholder="请输入字段名" clearable />
    </el-form-item>
    <el-form-item label="标题">
      <el-input v-model="activeData.label" placeholder="请输入标题" clearable />
    </el-form-item>
    <el-form-item label="栅格布局">
      <el-slider v-model="activeData.span" :min="1" :max="24" style="width: 96%" :marks="{ 12: '' }"></el-slider>
    </el-form-item>
    <el-form-item label="标签宽度">
      <el-input v-model="activeData.labelWidth" type="number" :min="0" :max="300" :step="1" placeholder="请输入标签宽度" />
    </el-form-item>
    <el-form-item label="是否禁用">
      <el-switch v-model="activeData.disabled" />
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
defineProps({
  activeData: {
    type: Object,
    default: () => {}
  }
})
</script>
<style scoped lang="scss"></style>
