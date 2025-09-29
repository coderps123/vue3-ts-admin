<template>
  <!-- 基本信息 -->
  <CommonItemForm :activeData="activeData">
    <!-- 特有 -->
    <el-divider content-position="left">特有属性</el-divider>
    <el-form-item label="默认值">
      <el-input v-model="activeData.defaultValue" placeholder="请输入默认值" />
    </el-form-item>
    <el-form-item label="尺寸">
      <el-radio-group v-model="activeData.size">
        <el-radio-button label="large">large</el-radio-button>
        <el-radio-button label="default">default</el-radio-button>
        <el-radio-button label="small">small</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="颜色格式">
      <el-select v-model="activeData['color-format']" placeholder="请选择颜色格式" @change="colorFormatChange">
        <el-option v-for="item in colorFormatList" :key="item" :label="item" :value="item" />
      </el-select>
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

const colorFormatList = ['hsl', 'hsv', 'rgb', 'hex']

function colorFormatChange(val) {
  props.activeData.defaultValue = undefined
  props.activeData['show-alpha'] = val === 'rgb'
  props.activeData.renderKey = +new Date()
}
</script>
<style scoped lang="scss"></style>
