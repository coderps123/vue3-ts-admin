<template>
  <div class="view-container">
    <SearchConfig :configs="searchConfig" :on-search="handleSearch" :beforeSearch="handleBeforeSearch"></SearchConfig>
    <BasicTable ref="basicTableRef" title="表单列表" :columns="columns" :list="list" :getList="getList" :params="params" :total="total" :loading="loading">
      <template #action>
        <el-button type="primary" @click="handleCreate('')">新增表单</el-button>
      </template>
      <template #operate="{ record }">
        <el-link :underline="false" type="primary" @click="handleCreate(record)">编辑</el-link>
        <el-divider direction="vertical" />
        <el-link :underline="false" type="primary" @click="handleDelete(record.id)">删除</el-link>
        <el-divider direction="vertical" />
        <el-link :underline="false" type="primary" @click="handleDetail(record.id)">详情</el-link>
      </template>
    </BasicTable>
    <DetailDialog v-model="detailDialog.visible" v-if="detailDialog.visible" title="查看详情" :data="detailDialog.data"></DetailDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, unref } from 'vue'
import { useRouter } from 'vue-router'
import { getForm, removeForm } from '@/services/resource'
import { ElMessage, ElMessageBox } from 'element-plus'
import DetailDialog from './DetailDialog.vue'
import { columns, searchConfigs } from './config'

defineProps({
  buttonParams: {
    type: Object,
    default: () => {}
  }
})

const router = useRouter()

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
  const res = await getForm(handleParseParam())
  if (res.success) {
    list.value = res.data.rows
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
  ElMessageBox.confirm('该操作将删除所选权限，是否继续？', 'Warning', {
    type: 'warning'
  }).then(async () => {
    const res = await removeForm(id)
    if (res.success) {
      ElMessage.success(res.message)
      getList()
    }
  })
}

function handleCreate(record: any) {
  if (record) {
    // 编辑
    router.push({
      name: 'FormDesign',
      query: {
        id: record.id
      }
    })
  } else {
    // 新增
    router.push({
      name: 'FormDesign'
    })
  }
}

const detailDialog = ref<any>({
  visible: false,
  data: {}
})
function handleDetail(id) {
  detailDialog.value.visible = true
  detailDialog.value.data.id = id
}
</script>

<style></style>
