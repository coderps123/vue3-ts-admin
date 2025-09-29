<template>
  <el-form label-width="85px">
    <el-form-item label="表单ref">
      <el-input v-model="formConf.formRef" placeholder="请输入ref" clearable />
    </el-form-item>
    <el-form-item label="数据模型">
      <el-input v-model="formConf.formModel" placeholder="请输入表单数据模型" clearable />
    </el-form-item>
    <el-form-item label="校验模型">
      <el-input v-model="formConf.formRules" placeholder="请输入表单校验模型" clearable />
    </el-form-item>
    <el-form-item label="表单尺寸">
      <el-radio-group v-model="formConf.size">
        <el-radio-button label="large">large</el-radio-button>
        <el-radio-button label="default">default</el-radio-button>
        <el-radio-button label="small">small</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="对齐方式">
      <el-radio-group v-model="formConf.labelPosition">
        <el-radio-button label="left">Left</el-radio-button>
        <el-radio-button label="right">Right</el-radio-button>
        <el-radio-button label="top">Top</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="标签宽度">
      <el-input-number v-model="formConf.labelWidth" :min="0" :max="300" />
    </el-form-item>
    <el-form-item label="栅栏间隔">
      <el-input-number v-model="formConf.gutter" :min="0" :max="300" />
    </el-form-item>
    <el-form-item label="表单按钮">
      <el-switch v-model="formConf.formBtns" />
    </el-form-item>
    <el-form-item label="禁用表单">
      <el-switch v-model="formConf.disabled" />
    </el-form-item>
    <el-form-item label="组件边框">
      <el-switch v-model="formConf.unfocusedComponentborder" />
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
defineProps({
  formConf: {
    type: Object,
    default: () => {}
  }
})
</script>
<style scoped lang="scss"></style>
