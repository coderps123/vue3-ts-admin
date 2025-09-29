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
  { label: '日(date)', value: 'date', format: 'YYYY-MM-DD', valueFormat: 'YYYY-MM-DD' },
  { label: '周(week)', value: 'week', format: '[Week] ww', valueFormat: 'YYYY-MM-DD' },
  { label: '月(month)', value: 'month', format: 'YYYY-MM', valueFormat: 'YYYY-MM' },
  { label: '年(year)', value: 'year', format: 'YYYY', valueFormat: 'YYYY' },
  { label: '日期时间(datetime)', value: 'datetime', format: 'YYYY-MM-DD HH:mm:ss', valueFormat: 'YYYY-MM-DD HH:mm:ss' },
  { label: '多个日期(dates)', value: 'dates', format: 'YYYY-MM-DD', valueFormat: 'YYYY-MM-DD' }
]

function timeTypeChange(val) {
  props.activeData.defaultValue = undefined
  const curObj = timeTypeList.find(item => item.value === val)
  props.activeData.format = curObj?.format
  props.activeData['value-format'] = curObj?.valueFormat
}
</script>
<style scoped lang="scss"></style>
