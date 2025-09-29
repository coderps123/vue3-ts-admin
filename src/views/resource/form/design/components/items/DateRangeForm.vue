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
    <el-form-item label="时间类型">
      <el-select v-model="activeData.type" placeholder="请选择时间类型" @change="timeTypeChange">
        <el-option v-for="item in timeTypeList" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="时间格式">
      <el-input v-model="activeData.format" placeholder="HH:mm:ss" />
    </el-form-item>
    <el-form-item label="开始占位">
      <el-input v-model="activeData['start-placeholder']" placeholder="请输入开始占位符" />
    </el-form-item>
    <el-form-item label="结束占位">
      <el-input v-model="activeData['end-placeholder']" placeholder="请输入结束占位符" />
    </el-form-item>
    <el-form-item label="分割符">
      <el-input v-model="activeData['range-separator']" placeholder="请输入分割符" />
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

const timeTypeList = [
  { label: '日期范围(daterange)', value: 'daterange', format: 'YYYY-MM-DD' },
  { label: '月范围(monthrange)', value: 'monthrange', format: 'YYYY-MM' },
  { label: '日期时间范围(datetimerange)', value: 'datetimerange', format: 'YYYY-MM-DD HH:mm:ss' }
]

function timeTypeChange(val) {
  props.activeData.defaultValue = undefined
  const curObj = timeTypeList.find(item => item.value === val)
  props.activeData.format = curObj?.format
  props.activeData['value-format'] = curObj?.format
}
</script>
<style scoped lang="scss"></style>
