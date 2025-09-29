<template>
  <div class="right-container">
    <el-tabs v-model="activeTabName">
      <el-tab-pane label="组件属性" name="comp">
        <el-scrollbar :wrap-style="{ height: '100%' }" :view-style="{ margin: '0 10px' }">
          <component :is="currentComp" :activeData="activeData"></component>
        </el-scrollbar>
      </el-tab-pane>
      <el-tab-pane label="表单属性" name="form">
        <el-scrollbar :wrap-style="{ height: '100%' }" :view-style="{ margin: '0 10px' }">
          <formComp :formConf="formConf" />
        </el-scrollbar>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import compMap from './components'
import formComp from './components/form/Index.vue'
import { transformLargeHump } from '@/common/utils'

const activeTabName = ref('comp')

const props = defineProps({
  activeData: {
    type: Object,
    default: () => {}
  },
  formConf: {
    type: Object,
    default: () => {}
  }
})

const currentComp = computed(() => compMap[transformLargeHump(`${props.activeData.tagIcon}-form`)])
</script>
<style scoped lang="scss">
.right-container {
  width: 350px;
  border-left: 1px solid #f0f0f0;
  .el-tabs {
    height: 100%;
    padding-bottom: 20px;
  }
}

:deep(.el-tabs__nav) {
  width: 100%;
  .el-tabs__item {
    height: 45px;
    width: 50%;
    display: inline-flex;
    justify-content: center;
    align-items: center;
  }
}
:deep(.el-tabs__content) {
  height: calc(100% - 45px - 15px);
  .el-tab-pane {
    height: 100%;
  }
}
</style>
