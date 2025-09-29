<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <!-- <el-form-item label="默认值">
        <el-input type="password" v-model="activeData.defaultValue" placeholder="请输入默认值" clearable show-password :maxlength="activeData.maxlength"/>
      </el-form-item> -->
    <el-form-item label="开启文字">
      <el-input v-model="activeData['active-text']" placeholder="请输入开启文字" />
    </el-form-item>
    <el-form-item label="关闭文字">
      <el-input v-model="activeData['inactive-text']" placeholder="请输入关闭文字" />
    </el-form-item>
    <el-form-item label="开启颜色">
      <el-color-picker v-model="activeData['active-color']" />
    </el-form-item>
    <el-form-item label="关闭颜色">
      <el-color-picker v-model="activeData['inactive-color']" />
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
