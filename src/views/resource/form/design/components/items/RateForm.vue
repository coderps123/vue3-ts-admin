<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <el-form-item label="默认值">
      <el-input v-model="activeData.defaultValue" placeholder="请输入默认值" />
    </el-form-item>
    <el-form-item label="允许半选">
      <el-switch v-model="activeData['allow-half']" />
    </el-form-item>
    <el-form-item label="辅助文字">
      <el-switch v-model="activeData['show-text']" @change="showTextChange" />
    </el-form-item>
    <el-form-item label="显示分数">
      <el-switch v-model="activeData['show-score']" @change="showScoreChange" />
    </el-form-item>

    <el-form-item label="可清空">
      <el-switch v-model="activeData.clearable" />
    </el-form-item>
  </CommonItemForm>
</template>

<script setup lang="ts">
import CommonItemForm from '../CommonItemForm.vue'

const props = defineProps({
  activeData: {
    type: Object,
    default: () => {}
  }
})

function showTextChange(val) {
  props.activeData['show-score'] = !val
}
function showScoreChange(val) {
  props.activeData['show-text'] = !val
}
</script>
<style scoped lang="scss"></style>
