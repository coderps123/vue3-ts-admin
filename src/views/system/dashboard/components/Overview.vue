<template>
  <div>
    <el-row :gutter="20">
      <el-col :span="6">当前平台：</el-col>
      <el-col :span="6">{{ data?.name }}</el-col>
      <el-col :span="6">历史访问量：</el-col>
      <el-col :span="6">{{ data?.access }}</el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="6">交易成功量：</el-col>
      <el-col :span="6">{{ data?.dealSuccess }}</el-col>
      <el-col :span="6">所有商品：</el-col>
      <el-col :span="6">{{ data?.productCount }}</el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="6">更新次数：</el-col>
      <el-col :span="6">{{ data?.updateCount }}</el-col>
      <el-col :span="6">版本：</el-col>
      <el-col :span="6">{{ data?.version }}</el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    default: () => {}
  }
})
</script>

<style lang="scss" scoped></style>
