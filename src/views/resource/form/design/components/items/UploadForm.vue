<template>
  <CommonItemForm :activeData="activeData">
    <!-- 特有属性 -->
    <el-divider content-position="left">特有属性</el-divider>
    <el-form-item label="文件类型">
      <el-select v-model="activeData['file-type']" placeholder="请选择文件类型">
        <el-option v-for="item in fileTypeList" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
    </el-form-item>
    <el-form-item label="文件字段名">
      <el-input v-model="activeData.name" placeholder="请输入文件字段名" clearable />
    </el-form-item>
    <el-form-item label="文件大小">
      <el-input v-model="activeData.fileSize" placeholder="请输入文件大小" clearable>
        <template #append>
          <el-select v-model="activeData.sizeUnit" style="width: 70px">
            <el-option label="KB" value="KB" />
            <el-option label="MB" value="MB" />
            <el-option label="GB" value="GB" />
          </el-select>
        </template>
      </el-input>
    </el-form-item>
    <el-form-item label="上传地址">
      <el-input v-model="activeData.action" placeholder="请输入上传地址" clearable />
    </el-form-item>
    <el-form-item label="按钮文字">
      <el-input v-model="activeData.trigger" placeholder="请输入按钮文字" clearable />
    </el-form-item>
    <el-form-item label="列表类型">
      <el-radio-group v-model="activeData['list-type']">
        <el-radio-button label="text">text</el-radio-button>
        <el-radio-button label="picture">picture</el-radio-button>
        <el-radio-button label="picture-card">picture-card</el-radio-button>
      </el-radio-group>
    </el-form-item>

    <el-form-item label="上传方式">
      <el-radio-group v-model="activeData['auto-upload']">
        <el-radio-button :label="true">自动上传</el-radio-button>
        <el-radio-button :label="false">手动上传</el-radio-button>
      </el-radio-group>
    </el-form-item>

    <el-form-item label="显示提示">
      <el-switch v-model="activeData.tip" />
    </el-form-item>
    <el-form-item label="是否多选">
      <el-switch v-model="activeData.multiple" />
    </el-form-item>

    <!-- 前缀后缀 -->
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

const fileTypeList = [{ label: '图片', value: 'image/*' }]
</script>
<style scoped lang="scss"></style>
