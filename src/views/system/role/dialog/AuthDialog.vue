<template>
  <el-dialog v-model="dialog.visible" :title="formData.title" :close-on-click-modal="false" draggable>
    <el-tree class="default-tree" ref="treeRef" :data="data" :props="{ label: 'title' }" default-expand-all :default-checked-keys="formData.defaultCheckedIds" show-checkbox node-key="id"></el-tree>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="ok">提交</el-button>
        <el-button @click="dialog.visible = false"> 取消 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getPermission, modifyPermissionByRole } from '@/services/system'

const emits = defineEmits(['getList'])

const props = defineProps({
  dialog: {
    type: Object,
    default: () => {
      return {
        visible: true,
        data: {}
      }
    }
  }
})

const formData = reactive({
  title: '权限配置',
  ...props.dialog.data
})

const treeRef = ref<any>({})
async function ok() {
  const { id = '' } = formData
  const http = modifyPermissionByRole
  const ids = treeRef.value?.getCheckedKeys() || []
  const res = await http({ permissionIds: ids, id })
  if (res.success) {
    ElMessage.success(res.message)
    props.dialog.visible = false
    emits('getList')
  }
}

const data = ref([])
const getData = async () => {
  const res = await getPermission({ type: 'all' })
  if (res.success) {
    data.value = res.data.list
  }
}
getData()
</script>

<style></style>
