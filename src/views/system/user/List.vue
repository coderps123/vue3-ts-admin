<template>
  <div class="view-container">
    <SearchConfig :configs="searchConfig" :on-search="handleSearch" :beforeSearch="handleBeforeSearch"></SearchConfig>
    <BasicTable ref="basicTableRef" title="用户列表" :columns="columns" :list="list" :getList="getList" :params="params" :total="total" :loading="loading">
      <template #action>
        <el-button type="primary" @click="handleCreate('')" v-if="createButton.hasAuth">{{ createButton.label }}</el-button>
      </template>
      <template #name="{ val, record }">
        <el-link :underline="false" type="primary" @click="goDetail(record)">{{ val }}</el-link>
      </template>
      <template #operate="{ record }">
        <el-link :underline="false" type="primary" @click="handleCreate(record)" v-if="editButton.hasAuth">{{ editButton.label }}</el-link>
        <el-divider direction="vertical" />
        <el-link :underline="false" type="primary" @click="handleDelete(record.id)" v-if="deleteButton.hasAuth">{{ deleteButton.label }}</el-link>
      </template>
    </BasicTable>
    <AddDialog :dialog="addDialog" v-if="addDialog.visible" @getList="getList"></AddDialog>
    <common-detail v-if="detail.visible" :title="detail.data.username" @goBack="goBack" :span="6">
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="所属角色">{{ detail.data.roleName }}</common-detail-item>
      <common-detail-item label="描述">{{ detail.data.remark }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <common-detail-item label="用户名">{{ detail.data.username }}</common-detail-item>
      <template #custom-render>
        <el-tabs type="card">
          <el-tab-pane label="User" name="first">User</el-tab-pane>
          <el-tab-pane label="Config" name="second">Config</el-tab-pane>
          <el-tab-pane label="Role" name="third">Role</el-tab-pane>
          <el-tab-pane label="Task" name="fourth">Task</el-tab-pane>
        </el-tabs>
      </template>
    </common-detail>
  </div>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { getUser, removeUser } from '@/services/system'
import AddDialog from './dialog/AddDialog.vue'
import { columns, searchConfigs } from './config'
import authValidator from '@/common/hooks/auth'

const props = defineProps({
  buttonParams: {
    type: Object,
    default: () => {}
  }
})
// 按钮权限控制
const createButton = authValidator(props.buttonParams, 'create')
const editButton = authValidator(props.buttonParams, 'edit')
const deleteButton = authValidator(props.buttonParams, 'delete')

const searchConfig = ref(searchConfigs)

const list = ref<any[]>([])
const params = ref<any>({
  page: 1,
  size: 5
})
const total = ref<number>(0)
const loading = ref<boolean>(false)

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
  const res = await getUser(handleParseParam())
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

function handleBeforeSearch(formData: any) {
  if (formData.rangLg >= formData.rangLt) {
    formData.rangLg = 0
  }
}

const basicTableRef = ref(null)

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
      roleIds: record.roles.map((item: any) => item.id),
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

// 详情
const detail = ref<any>({
  visible: false,
  data: {}
})
function goDetail(record: any) {
  detail.value = {
    visible: true,
    data: record
  }
}
function goBack() {
  detail.value = {
    visible: false,
    data: {}
  }
  getList()
}
</script>

<style></style>
