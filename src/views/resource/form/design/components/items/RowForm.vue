<template>
  <el-form label-width="85px">
    <!-- 基本信息 -->
    <el-divider content-position="left">基本属性</el-divider>
    <el-form-item label="组件名">
      {{ activeData.componentName }}
    </el-form-item>
    <el-form-item label="栅格布局">
      <el-slider v-model="activeData.span" :min="1" :max="24" style="width: 96%" />
    </el-form-item>
    <el-form-item label="栅栏间隔">
      <el-input-number v-model="activeData.gutter" :min="0" :max="300" />
    </el-form-item>
    <el-form-item label="布局模式">
      <el-radio-group v-model="activeData.type">
        <el-radio-button label="default">default</el-radio-button>
        <el-radio-button label="flex">flex</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="水平排列" v-if="activeData.type === 'flex'">
      <el-select v-model="activeData.justify" placeholder="请选择" @change="handleChange">
        <el-option v-for="item in justifyContentOptions" :key="item" :label="item" :value="item"> </el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="垂直排列" v-if="activeData.type === 'flex'">
      <el-radio-group v-model="activeData.align" @change="handleChange">
        <el-radio-button label="top">top</el-radio-button>
        <el-radio-button label="middle">middle</el-radio-button>
        <el-radio-button label="bottom">bottom</el-radio-button>
      </el-radio-group>
    </el-form-item>
    <el-divider content-position="left">布局结构树</el-divider>
    <el-tree :data="[activeData]" draggable :props="defaultProps" default-expand-all></el-tree>
  </el-form>
</template>

<script setup lang="ts">
const props = defineProps({
  activeData: {
    type: Object,
    default: () => {}
  }
})

const defaultProps = {
  children: 'children',
  label: data => {
    const { label, vModel, layout } = data
    let componentName
    if (layout === 'rowFormItem') {
      componentName = data.componentName
    } else if (layout === 'colFormItem') {
      componentName = `${label}: ${vModel}`
    }
    return componentName
  }
}

const justifyContentOptions = ['start', 'end', 'center', 'space-around', 'space-between']

function handleChange() {
  props.activeData.renderKey = +new Date()
}
</script>
<style scoped lang="scss"></style>
