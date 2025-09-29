<template>
  <div>
    <SearchConfig :configs="searchConfigs" :on-search="handleSearch"></SearchConfig>
    <BasicTable ref="basicTableRef" title="角色列表" :columns="columns" :list="list" :getList="getList" :params="params" :total="total" :loading="loading">
      <template #action>
        <el-button type="primary" @click="handleCreate('')">添加</el-button>
      </template>
      <template #operate="{ record }">
        <el-link :underline="false" type="primary" @click="handleCreate(record)" :disabled="record.code === 'admin'">编辑</el-link>
        <el-divider direction="vertical" />
        <el-link :underline="false" type="primary" @click="handleDelete(record.id)" :disabled="record.code === 'admin'">删除</el-link>
        <el-divider direction="vertical" />
        <el-link :underline="false" type="primary" @click="handleAuth(record)">权限配置</el-link>
      </template>
    </BasicTable>
    <AddDialog :dialog="addDialog" v-if="addDialog.visible" @getList="getList"></AddDialog>
    <AuthDialog :dialog="authDialog" v-if="authDialog.visible" @getList="getList"></AuthDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { getRole, removeRole } from '@/services/system'
import AddDialog from './dialog/AddDialog.vue'
import AuthDialog from './dialog/AuthDialog.vue'
import { columns, searchConfigs } from './config'

const list = ref<any[]>([])
const params = ref<any>({
  page: 1,
  size: 5
})
const total = ref<number>(0)
const loading = ref<boolean>(false)
const basicTableRef = ref(null)

const handleParseParam = () => {
  const resParams = {
    ...unref(params),
    ...JSON.parse(params.value.params)
  }
  delete resParams.params
  return resParams
}

async function getList() {
  loading.value = true
  const res = await getRole(handleParseParam())
  if (res.success) {
    list.value = res.data.list
    total.value = res.data.total
  }
  loading.value = false
}

function handleSearch(searchParam: string) {
  params.value.params = searchParam
  getList()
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
      title: '编辑角色'
    }
  } else {
    // 新增
    addDialog.value.data = {
      title: '添加角色'
    }
  }
  addDialog.value.visible = true
}

async function handleDelete(id: number) {
  const res = await removeRole(id)
  if (res.success) {
    getList()
  }
}

const authDialog = ref({
  visible: false,
  data: {}
})
function handleAuth(record: any) {
  authDialog.value.visible = true
  authDialog.value.data = {
    defaultCheckedIds: record.permissionIds,
    id: record.id
  }
}
</script>

<style></style>
