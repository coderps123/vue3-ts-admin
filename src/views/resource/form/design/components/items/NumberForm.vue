<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <!-- <el-form-item label="默认值">
        <el-input type="password" v-model="activeData.defaultValue" placeholder="请输入默认值" clearable show-password :maxlength="activeData.maxlength"/>
      </el-form-item> -->
    <el-form-item label="占位提示">
      <el-input v-model="activeData.placeholder" placeholder="请输入占位提示" clearable />
    </el-form-item>
    <el-form-item label="步数">
      <el-input-number v-model="activeData.step" :min="0" />
    </el-form-item>
    <el-form-item label="精度">
      <el-input-number v-model="activeData.precision" :min="0" :max="10" />
    </el-form-item>
    <el-form-item label="严格步进">
      <el-switch v-model="activeData['step-strictly']" />
    </el-form-item>

    <el-form-item label="能否清空">
      <el-switch v-model="activeData.clearable" />
    </el-form-item>
    <el-form-item label="是否只读">
      <el-switch v-model="activeData.readonly" />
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
