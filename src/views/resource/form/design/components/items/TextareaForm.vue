<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <!-- <el-form-item label="默认值">
        <el-input v-model="activeData.defaultValue" placeholder="请输入默认值" clearable />
      </el-form-item> -->
    <el-form-item label="占位提示">
      <el-input v-model="activeData.placeholder" placeholder="请输入占位提示" clearable />
    </el-form-item>
    <el-form-item label="最小行数">
      <el-input-number v-model="activeData.autosize.minRows" :min="1" />
    </el-form-item>
    <el-form-item label="最大行数">
      <el-input-number v-model="activeData.autosize.maxRows" :min="1" />
    </el-form-item>
    <el-form-item label="最多输入">
      <el-input v-model="activeData.maxlength" placeholder="请输入字符长度" clearable>
        <template #append>个字符</template>
      </el-input>
    </el-form-item>
    <el-form-item label="输入统计">
      <el-switch v-model="activeData['show-word-limit']" />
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
