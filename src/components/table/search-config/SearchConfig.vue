<template>
  <div class="search-config" ref="searcgConfigRef">
    <div class="search-config-item" v-for="(item, index) in resultConfigs" :key="index" :style="{ width: cellWidth + '%' }">
      <el-input v-if="item.type === 'Input'" v-model="form[item.key]" :placeholder="item.label" clearable :disabled="item.disabled" />
      <el-input v-else-if="item.type === 'NumberInput'" v-model="form[item.key]" :placeholder="item.label" clearable :disabled="item.disabled" type="number" :max="item.max" :min="item.min" :step="item.step" />
      <el-select v-else-if="item.type === 'Select'" v-model="form[item.key]" clearable :placeholder="item.label" :multiple="item.multiple" :filterable="item.filterable" :allow-create="item.allowCreate" :disabled="item.disabled">
        <el-option v-for="(child, childIndex) in item.data" :key="childIndex" :label="child[getSelectProp(item.props, 'label')]" :value="child[getSelectProp(item.props, 'value')]" />
      </el-select>
      <el-date-picker v-else-if="item.type === 'DateTimeRange'" v-model="form[item.key]" type="datetimerange" range-separator="-" :start-placeholder="`${item.label}开始时间`" :end-placeholder="`${item.label}结束时间`" :disabled="item.disabled" />
      <el-date-picker v-else-if="item.type === 'DateRange'" v-model="form[item.key]" type="daterange" range-separator="-" :start-placeholder="`${item.label}开始时间`" :end-placeholder="`${item.label}结束时间`" :disabled="item.disabled" />
      <el-date-picker v-else-if="item.type === 'Date'" v-model="form[item.key]" type="date" range-separator="-" :placeholder="item.label" :disabled="item.disabled" />
      <el-cascader v-else-if="item.type === 'Cascader'" :placeholder="item.label" v-model="form[item.key]" :options="item.data" :props="getCasProps(item)" clearable filterable :disabled="item.disabled" />
    </div>
    <div class="search-config-item" v-for="item in fillCount" :key="item" :style="{ width: cellWidth + '%' }"></div>
    <div class="search-config-item operate">
      <el-button type="primary" :icon="Search" @click="hanldeSearch">搜索</el-button>
      <el-button type="" :icon="Refresh" @click="hanldeReset">重置</el-button>
      <el-link class="operate-advance" type="primary" :underline="false" v-if="cols - 1 < filterConfigs.length" @click="isAdvance = !isAdvance">
        <el-icon :class="['more-icon', isAdvance ? 'is-advance' : '']"><DArrowLeft /></el-icon>
        高级
      </el-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, nextTick, type PropType } from 'vue'
import type { ISearchConfig } from '../types'
import { Search, Refresh, DArrowLeft } from '@element-plus/icons-vue'
import { throttle } from '../../utils'
import { getValueByObject } from '../../utils'
const ColWidth = 400

const props = defineProps({
  configs: {
    type: Array as PropType<ISearchConfig[]>,
    default: () => []
  },
  onSearch: {
    type: Function,
    default: () => {}
  },
  immediateSearch: {
    type: Boolean,
    default: true
  },
  beforeSearch: {
    type: Function,
    default: () => {}
  }
})

// 处理参数并返回
const handleParams = () => {
  // 过滤无效数据
  const params: any = {}
  props.configs.forEach(item => {
    const { key, initValue } = item
    if (initValue) {
      params[key] = initValue
      if (!form.value[key]) {
        form.value[key] = initValue
      }
    }
    if (form.value[key] !== undefined && form.value[key] !== '') {
      params[key] = form.value[key]
    }
  })
  return Object.keys(params).length ? JSON.stringify(params) : '{}'
}

// 查询参数
const form = ref<any>({})
// 数据初始化
const init = () => {
  props.configs.forEach(async item => {
    const { key, initValue, api } = item
    if (initValue !== undefined) {
      form.value[key] = initValue
    }
    if (api) {
      const { service, prop, params = {} } = api || {}
      const res = await service(params)
      if (res.success) {
        item.data = getValueByObject(prop, res)
      }
    }
  })
  if (props.immediateSearch && props.configs.length) {
    // 开启立即查询
    hanldeSearch()
  }
}
init()

// 去除常量的数组
const filterConfigs = computed(() => props.configs.filter(item => item.type !== 'Const'))

// 获取选择器的属性
function getSelectProp(props: any = {}, prop: string | number) {
  return {
    label: 'name',
    value: 'id',
    ...props
  }[prop]
}

// 获取级联的props
function getCasProps(item: any) {
  const { props = {} } = item
  return {
    label: 'name',
    value: 'id',
    checkStrictly: true,
    ...props
  }
}

// 搜索
function hanldeSearch() {
  if (props.beforeSearch) props.beforeSearch(form.value)
  const params = handleParams()
  if (props.onSearch) props.onSearch(params)
}
// 重置
function hanldeReset() {
  form.value = {}
  hanldeSearch()
}

// 列的个数
const cols = ref<number>(4)
// 设置cols
const setCols = () => {
  const width = searcgConfigRef.value?.offsetWidth
  const count = Math.floor(width / ColWidth)
  cols.value = count > 1 ? count : 1
}

// 高级按钮
const isAdvance = ref<boolean>(false)

// 最终展示的数组
const resultConfigs = computed(() => {
  return !isAdvance.value ? [...filterConfigs.value].splice(0, cols.value - 1) : filterConfigs.value
})

// 每一列的宽度百分比
const cellWidth = computed(() => 100 / cols.value)
// 填充个数
const fillCount = computed(() => cols.value - 1 - (resultConfigs.value.length % cols.value))

const searcgConfigRef = ref<any>(null)
const resize = () => {
  setCols()
}
onMounted(() => {
  nextTick(() => {
    resize()
    window.addEventListener('resize', throttle(resize, 300))
  })
})
</script>

<style scoped lang="scss">
.search-config {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  padding-bottom: 10px;
  .search-config-item {
    padding: 5px;
    :deep(.el-date-editor) {
      width: 100% !important;
    }
    :deep(.el-input__wrapper) {
      width: 100% !important;
    }
    :deep(.el-cascader) {
      width: 100% !important;
    }
  }
  .operate {
    display: flex;
    justify-content: flex-end;
  }
}
.operate-advance {
  margin-left: 10px;
  .more-icon {
    margin-right: 4px;
    transition: 0.6s transform;
    transform: rotate(-90deg);
  }
  .is-advance {
    transform: rotateZ(90deg);
  }
}
</style>
