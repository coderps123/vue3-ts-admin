<template>
  <div @mousemove="testThrottle()">
    <el-button @click="handleCreate('')">添加</el-button>
    <el-button @click="testDebounce()">测试防抖函数</el-button>
    <!-- <el-button @click="testThrottle()">测试节流函数</el-button> -->
    <BasicTable ref="basicTableRef" title="用户列表" :columns="columns" :list="list" :getList="getList" :params="params" :total="total" :loading="loading">
      <template #operate="{ record }">
        <el-link :underline="false" type="primary" @click="handleCreate(record)">编辑</el-link>
        <el-divider direction="vertical" />
        <el-link :underline="false" type="primary" @click="handleDelete(record.id)">删除</el-link>
      </template>
    </BasicTable>
    <AddDialog :dialog="addDialog" v-if="addDialog.visible" @getList="getList"></AddDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { getUser, removeUser } from '@/services/system'
import AddDialog from './dialog/AddDialog.vue'
import { debounce, throttle } from '@/common/utils/index'

const statusMap: any = {
  login: '登入',
  logout: '登出'
}
const columns = [
  { type: 'selection', width: '50px' },
  { label: '用户名', prop: 'username', sortable: 'custom' },
  { label: '密码', prop: 'password', hidden: true },
  { label: '登录状态', prop: 'status', customRender: (val: string | number) => statusMap[val] },
  { label: '创建时间', prop: 'time', sortable: true },
  { label: '操作', scopedSlots: { customRender: 'operate' } }
]
const list = ref<any[]>([])
const params = ref({
  page: 1,
  size: 5
})
const total = ref<number>(0)
const loading = ref<boolean>(false)

async function getList() {
  loading.value = true
  const res = await getUser(unref(params))
  if (res.success) {
    list.value = res.data.rows
    total.value = res.data.total
  }
  loading.value = false
}

const basicTableRef = ref(null)

const fn = () => {
  console.log('test')
}
const testDebounce = debounce(fn, 500, true)

const testThrottle = throttle(fn, 500)

async function handleDelete(id: number) {
  const res = await removeUser(id)
  if (res.success) {
    getList()
  }
}

const addDialog = ref({
  visible: false,
  data: {}
})
function handleCreate(record: any) {
  if (record) {
    // 编辑
    addDialog.value.data = {
      ...record,
      title: '编辑用户'
    }
  } else {
    // 新增
    addDialog.value.data = {
      title: '添加用户'
    }
  }
  addDialog.value.visible = true
}
</script>

<style></style>
