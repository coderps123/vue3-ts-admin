<template>
  <el-form label-width="85px">
    <!-- 基本信息 -->
    <el-divider content-position="left">基本属性</el-divider>
    <el-form-item label="字段名">
      <el-input v-model="activeData.vModel" placeholder="请输入字段名" clearable />
    </el-form-item>
    <el-form-item label="标题">
      <el-input v-model="activeData.label" placeholder="请输入标题" clearable />
    </el-form-item>
    <el-form-item label="栅格布局">
      <el-slider v-model="activeData.span" :min="1" :max="24" style="width: 96%" :marks="{ 12: '' }"></el-slider>
    </el-form-item>
    <el-form-item label="标签宽度">
      <el-input v-model="activeData.labelWidth" type="number" :min="0" :max="300" :step="1" placeholder="请输入标签宽度" />
    </el-form-item>
    <el-form-item label="是否禁用">
      <el-switch v-model="activeData.disabled" />
    </el-form-item>
    <el-form-item label="是否必填">
      <el-switch v-model="activeData.required" />
    </el-form-item>

    <!-- 自定义内容 -->
    <slot></slot>

    <!-- 正则校验 -->
    <el-divider content-position="left">正则校验</el-divider>
    <div v-for="(item, index) in activeData.regList" :key="index" class="reg-item">
      <el-form-item label="表达式">
        <el-input v-model="item.pattern" placeholder="请输入正则表达式" clearable />
      </el-form-item>
      <el-form-item label="错误提示">
        <el-input v-model="item.message" placeholder="请输入错误提示" clearable />
      </el-form-item>
      <el-icon class="icon-circle-close-filled" @click="deleteRegItem(index)"><CircleCloseFilled /></el-icon>
    </div>
    <div class="reg-add" @click="addReg">
      <el-icon color="#409EFF"><CirclePlus /></el-icon>添加规则
    </div>
  </el-form>
</template>

<script setup lang="ts">
const props = defineProps({
  activeData: {
    type: Object,
    default: () => {}
  }
})

function deleteRegItem(index) {
  props.activeData.regList.splice(index, 1)
}

function addReg() {
  props.activeData.regList.push({
    pattern: '',
    message: ''
  })
}
</script>
<style scoped lang="scss">
.reg-item {
  position: relative;
  background-color: #f8f8f8;
  padding: 10px;
  border-radius: 4px;
  .icon-circle-close-filled {
    position: absolute;
    right: -8px;
    top: -8px;
    cursor: pointer;
    font-size: 18px;
  }
  :nth-child(2) {
    margin-bottom: 0;
  }
}
.reg-item + .reg-item {
  margin-top: 15px;
}
.reg-add {
  color: #409eff;
  display: flex;
  align-items: center;
  margin-top: 8px;
  margin-left: 10px;
  width: fit-content;
  cursor: pointer;
  .el-icon {
    margin-right: 8px;
  }
}
</style>
