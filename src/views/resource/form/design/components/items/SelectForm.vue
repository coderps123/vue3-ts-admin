<template>
  <CommonItemForm :activeData="activeData">
    <el-divider content-position="left">选项配置</el-divider>
    <draggable :list="activeData.options" animation="300" itemKey="value" group="select_options" :disabled="false">
      <template #item="{ element }">
        <el-row class="draggable_item" :gutter="4">
          <el-col :span="2"
            ><el-icon><Rank /></el-icon
          ></el-col>
          <el-col :span="10"><el-input v-model="element.label" placeholder="label" /></el-col>
          <el-col :span="10"><el-input v-model="element.value" placeholder="value" /></el-col>
          <el-col :span="2"
            ><el-icon @click="deleteSelectItem(element.value)" color="red"><Delete /></el-icon
          ></el-col>
        </el-row>
      </template>
    </draggable>
    <div class="select-option-add" @click="addSelectItem">
      <el-icon color="#409EFF"><CirclePlus /></el-icon>添加选项
    </div>

    <!-- 特有属性 -->
    <el-divider content-position="left">特有属性</el-divider>
    <!-- <el-form-item label="默认值">
        <el-input v-model="activeData.defaultValue" placeholder="请输入默认值" clearable />
      </el-form-item> -->
    <el-form-item label="占位提示">
      <el-input v-model="activeData.placeholder" placeholder="请输入占位提示" clearable />
    </el-form-item>
    <el-form-item label="能否清空">
      <el-switch v-model="activeData.clearable" />
    </el-form-item>
    <el-form-item label="是否多选">
      <el-switch v-model="activeData.multiple" @change="handleMultipleChange" />
    </el-form-item>
    <el-form-item label="可搜索">
      <el-switch v-model="activeData.filterable" />
    </el-form-item>
  </CommonItemForm>
</template>

<script setup lang="ts">
import draggable from 'vuedraggable'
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

function deleteSelectItem(value) {
  props.activeData.options = props.activeData.options.filter(item => item.value !== value)
}

function addSelectItem() {
  props.activeData.options.push({
    label: '',
    value: ''
  })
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
