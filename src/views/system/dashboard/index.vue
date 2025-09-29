<template>
  <div class="wrapper">
    <div class="header" v-if="!readonly">
      <div class="header-title">自定义首页</div>
      <div class="operate">
        <el-link :underline="false" type="primary" @click="handleReset()">恢复默认设置</el-link>
        <el-divider direction="vertical" />
        <el-button type="primary" @click="handleSubmit()">保存</el-button>
      </div>
    </div>
    <div class="container" :class="readonly ? 'readonly' : ''">
      <el-scrollbar :wrap-style="{ height: '100%' }" :view-style="{ height: '100%' }" v-if="!readonly">
        <ul class="aside">
          <li v-for="item in sideList" :key="item.title" class="side-item">
            <span>{{ item.title }}</span>
            <el-icon color="#409eff" size="18"><Plus /></el-icon>
          </li>
        </ul>
      </el-scrollbar>
      <div class="main">
        <el-scrollbar :wrap-style="{ height: '100%' }" :view-style="{ height: '100%' }">
          <grid-layout v-model:layout="layout" :col-num="12" :row-height="30" :is-draggable="!readonly" :is-resizable="!readonly" :is-mirrored="false" :vertical-compact="true" :margin="[10, 10]" :use-css-transforms="true">
            <grid-item v-for="item in layout" :x="item.x" :y="item.y" :w="item.w" :h="item.h" :i="item.i" :key="item.i">
              <CustomComponent :item="item" :readonly="readonly" @handleDelete="handleDelete"></CustomComponent>
            </grid-item>
          </grid-layout>
        </el-scrollbar>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { deepClone } from '@/common/utils'
import { modifyDashboardConfigs, getDashboardConfigs } from '@/services/system'
import { ElMessage } from 'element-plus'
import CustomComponent from './CustomComponent.vue'
import { defaultConfigs } from './config'

const props = defineProps({
  routerParams: {
    type: Object,
    default: () => {}
  }
})

const readonly = computed(() => props.routerParams.type === 'readonly')

const sideList = ref([
  { title: '平台概览', component: 'Overview', type: 'overview' },
  { title: '常用操作', component: 'VenderOverview', type: 'operate' },
  { title: '本月订单付费类型', component: 'PieCharts', type: 'pie' },
  { title: '用户访问控制', component: 'VenderOverview', type: 'user_access' },
  { title: '数据中心资源总览', component: 'VenderOverview', type: '' },
  { title: '待处理事项', component: 'VenderOverview', type: '' },
  { title: '订单总计', component: 'VenderOverview', type: '' },
  { title: '告警统计', component: 'VenderOverview', type: '' },
  { title: '消费总计', component: 'VenderOverview', type: '' },
  { title: '租户消费TOP5', component: 'VenderOverview', type: '' }
])

const layout = ref<any>([])
async function handleSubmit() {
  const result = JSON.stringify(
    layout.value.map(item => {
      return {
        ...item,
        attrs: {}
      }
    })
  )
  const params = {
    configs: result,
    type: 'dashboard'
  }
  const res = await modifyDashboardConfigs(params)
  if (res.success) {
    ElMessage.success(res.message)
  }
}
function handleReset() {
  layout.value = deepClone(defaultConfigs)
}
async function getConfigs() {
  const res = await getDashboardConfigs({ type: 'dashboard' })
  if (res.success) {
    layout.value = JSON.parse(res.data.configs) || deepClone(defaultConfigs)
  }
}
function init() {
  getConfigs()
}
init()

function handleDelete(val) {
  const index = layout.value.map(item => item.i).indexOf(val)
  layout.value.splice(index, 1)
}
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: absolute;
  z-index: 10;
  top: 0;
  left: 0;
  right: 0;
  height: 40px;
  border-bottom: 1px solid #f0f0f0;
  background-color: #fff;
  .header-title {
    font-weight: bold;
    font-size: 20px;
  }
  .operate {
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
}
.container {
  display: flex;
  height: 100%;
  border: 1px solid #f0f0f0;
  padding-top: 40px;
  .aside {
    // background-color: aqua;
    width: 200px;
    padding: 10px;
    border-right: 1px solid #f0f0f0;
    .side-item {
      padding: 10px;
      border: 1px solid #f0f0f0;
      background: linear-gradient(to right, rgba(64, 158, 255, 0.1), #ffffff);
      display: flex;
      justify-content: space-between;
      align-items: center;
      .el-icon {
        cursor: pointer;
      }
    }
    .side-item + .side-item {
      margin-top: 10px;
    }
  }
  .main {
    flex: 1;
    .vue-grid-item {
      border: 1px solid #dddddd;
      padding: 10px;
      .grid-item__header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 10px;
        .title {
          font-weight: bold;
        }
      }
      .vue-grid-item__content {
        height: calc(100% - 10px - 20px) !important;
      }
    }
  }
}
.readonly {
  border: none;
  padding-top: 0px;
}
</style>
