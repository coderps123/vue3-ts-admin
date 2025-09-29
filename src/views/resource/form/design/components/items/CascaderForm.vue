<template>
  <CommonItemForm :activeData="activeData">
    <el-divider content-position="left">选项配置</el-divider>

    <!-- 特有属性 -->
    <el-divider content-position="left">特有属性</el-divider>
    <el-form-item label="占位提示">
      <el-input v-model="activeData.placeholder" placeholder="请输入占位提示" clearable />
    </el-form-item>
    <el-form-item label="分隔符">
      <el-input v-model="activeData.separator" placeholder="请输入选项分隔符" />
    </el-form-item>
    <el-form-item label="能否清空">
      <el-switch v-model="activeData.clearable" />
    </el-form-item>
    <el-form-item label="是否多选">
      <el-switch v-model="activeData.props.multiple" @change="handleMultipleChange" />
    </el-form-item>
    <el-form-item label="可筛选">
      <el-switch v-model="activeData.filterable" />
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

function handleMultipleChange(val) {
  props.activeData.defaultValue = val ? [] : ''
}
</script>
<style scoped lang="scss">
.draggable_item {
  margin-top: 8px;
}
.draggable_item :nth-child(1),
:nth-child(4) {
  display: flex;
  justify-content: center;
  align-items: center;
  .el-icon {
    font-size: 18px;
    cursor: pointer;
  }
}
.draggable_item :nth-child(1) .el-icon {
  cursor: move;
}
.select-option-add {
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
