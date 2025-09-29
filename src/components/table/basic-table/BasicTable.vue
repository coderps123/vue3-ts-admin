<template>
  <div class="basic-table">
    <div class="table-header">
      <div class="opearte">
        <slot name="action"></slot>
      </div>
      <div class="operate">
        <el-tooltip content="刷新" placement="top">
          <el-button circle :icon="Refresh" @click="getList"></el-button>
        </el-tooltip>
        <el-tooltip content="操作" placement="top">
          <el-button circle :icon="Operation"></el-button>
        </el-tooltip>
        <el-dropdown trigger="click" :hide-on-click="false" :teleported="false">
          <span>
            <el-tooltip content="列设置" placement="top">
              <el-button circle :icon="Setting" class="ml-10"></el-button>
            </el-tooltip>
          </span>
          <template #dropdown>
            <el-dropdown-menu class="dropdown-menu">
              <div class="dropdown-header">
                <el-checkbox v-model="checkAll" :indeterminate="isIndeterminate" @change="handleCheckAllChange">列设置</el-checkbox>
                <el-link type="primary" :underline="false" @click="initColumns">重置</el-link>
              </div>
              <el-scrollbar max-height="300px">
                <draggable v-model="columnList" itemKey="key" handle=".i-icon-rank" ghost-class="ghost" chosen-class="chosenClass" animation="300">
                  <template #item="{ element }">
                    <div class="draggable-item" v-if="!element.hidden">
                      <el-icon class="i-icon-rank"><Rank /></el-icon>
                      <el-checkbox v-model="element.checked" :disabled="element.disabled" @change="handleCheckItemChange">{{ element.label }}</el-checkbox>
                    </div>
                  </template>
                </draggable>
              </el-scrollbar>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    <el-table ref="basicTable" :data="list" :border="border" v-bind="attrs" @sort-change="handleSortChange" v-loading="loading" style="width: 100%">
      <template v-for="column in columnList">
        <!-- 注意key值，不然无法正常实现响应式 -->
        <TableColumn v-if="column.checked && !column.hidden" :column="column" :key="column.key" :slots="slots"></TableColumn>
      </template>
    </el-table>
    <el-pagination v-if="pagination" v-model:current-page="params.page" v-model:page-size="params.size" :page-sizes="pageSizes" background :layout="layout" :total="total" @size-change="handleSizeChange" @current-change="handleCurrentChange" class="table-pagination" />
  </div>
</template>

<script setup lang="ts">
import { ref, useSlots, useAttrs, type PropType } from 'vue'
import TableColumn from '../table-column/TableColumn'
import { Refresh, Setting, Operation } from '@element-plus/icons-vue'
import type { IColumn, IParams } from '../types'
import draggable from 'vuedraggable'
import useTableMethod from '@/components/hooks/table/useTableMethod'

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  list: {
    type: Array,
    default: () => []
  },
  border: {
    type: Boolean,
    default: true
  },
  columns: {
    type: Array as PropType<IColumn[]>,
    default: () => []
  },
  params: {
    type: Object as PropType<IParams>,
    default: () => {}
  },
  total: {
    type: Number,
    default: 0
  },
  pageSizes: {
    type: Array,
    default: () => [5, 10, 20, 30, 50]
  },
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next, jumper'
  },
  background: {
    type: Boolean,
    default: true
  },
  getList: {
    type: Function,
    default: () => {}
  },
  loading: {
    type: Boolean,
    default: false
  },
  pagination: {
    type: Boolean,
    default: true
  }
})
const slots = useSlots()
const attrs = useAttrs()

const { basicTable, ...methodMap } = useTableMethod()

const checkAll = ref<boolean>(false)
const isIndeterminate = ref<boolean>(false)
// 列全选/全不选操作
function handleCheckAllChange(val: boolean) {
  isIndeterminate.value = false
  columnList.value.forEach(item => {
    if (item.disabled) return
    item.checked = val
  })
}
// 列单选操作
function handleCheckItemChange() {
  const filterColumn = columnList.value
  const total = filterColumn.length
  const checkedTotal = filterColumn.filter(column => column.checked).length
  checkAll.value = total === checkedTotal
  // isIndeterminate.value = checkedTotal > 0 && !checkAll.value
}

const columnList = ref<IColumn[]>([])
// 初始化列
const initColumns = () => {
  columnList.value = props.columns.map((column, index) => {
    const { disabled = false, checked = true, hidden = false, showOverflowTooltip = true, ...rest } = column
    return {
      ...rest,
      disabled, // 设置禁用
      checked, // 设置默认展示
      hidden, // 设置隐藏
      showOverflowTooltip,
      key: `key--${index}`
    }
  })
  handleCheckItemChange()
}
initColumns()

// 操作区域
function handleSizeChange(val: number) {
  console.log(val)
  props.getList()
}
function handleCurrentChange(val: number) {
  console.log(val)
  props.getList()
}

// onMounted(() => {
//   // props.getList()
// })

// 处理后台排序(默认只支持单个字段排序)
function handleSortChange({ column, order, prop }: any) {
  // 如果设置了前端排序，或者监听了sort-change事件，直接return出去
  if (column.sortable !== 'custom' || typeof attrs['sort-change'] === 'function') return
  if (order === null) {
    // 取消排序
    delete props.params.sort
  } else {
    props.params.sort = JSON.stringify({
      [prop]: order
    })
  }
  props.getList()
}

defineExpose({
  ...methodMap
})
</script>

<style scoped lang="scss">
$title-color: #333333;
.basic-table {
  border: 1px solid #f0f0f0;
  padding: 10px;
  :deep(.el-table__header) {
    tr th {
      background-color: var(--el-table-row-hover-bg-color);
      color: $title-color;
    }
  }
  .table-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    .title {
      display: flex;
      align-items: center;
    }
    .operate {
      .dropdown-menu {
        min-width: 200px;
        max-width: 400px;
        :deep(.dropdown-header) {
          display: flex;
          padding: 0 10px;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #f0f0f0;
          margin-bottom: 10px;
        }
        :deep(.draggable-item) {
          padding: 0 10px;
          display: block;
          .i-icon-rank {
            font-size: 16px;
            margin-right: 10px;
            cursor: move;
          }
        }
      }
    }
  }

  .table-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 10px;
  }
}

.chosenClass {
  background-color: var(--link-active-bg-color);
  opacity: 1;
  border: solid 1px var(--link-active-bg-color);
}
</style>
