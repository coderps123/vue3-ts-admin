<template>
  <el-dialog v-model="dialog.visible" :title="formData.title" :close-on-click-modal="false" draggable width="600px">
    <el-form ref="ruleFormRef" :model="formData" :rules="rules" label-width="120px" status-icon>
      <el-form-item label="角色名：" prop="name">
        <el-input v-model="formData.name" placeholder="请输入名称" />
      </el-form-item>
      <el-form-item label="角色标识：" prop="code">
        <el-input v-model="formData.code" :disabled="Boolean(formData.id)" placeholder="请输入角色标识" />
      </el-form-item>
      <el-form-item label="描述：" prop="remark">
        <el-input v-model="formData.remark" :autosize="{ minRows: 2, maxRows: 4 }" type="textarea" placeholder="请输入描述" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="ok(ruleFormRef)">提交</el-button>
        <el-button @click="dialog.visible = false"> 取消 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { createRole, modifyRole } from '@/services/system'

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

const rules = reactive<FormRules>({
  name: [
    { required: true, message: '角色名称不能为空', trigger: undefined },
    { min: 2, max: 20, message: '长度应在 2 到 20 之间', trigger: undefined }
  ],
  code: [
    { required: true, message: '角色标识不能为空', trigger: undefined },
    { min: 2, max: 50, message: '长度应在 2 到 50 之间', trigger: undefined }
  ]
})

const formData = reactive({
  name: '',
  code: '',
  remark: '',
  status: 1,
  ...props.dialog.data
})

const ruleFormRef = ref<FormInstance>()
async function ok(formEl: FormInstance | undefined) {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      const { id = '' } = formData
      const http = id ? modifyRole : createRole
      const res = await http(formData)
      if (res.success) {
        ElMessage.success(res.message)
        props.dialog.visible = false
        emits('getList')
      }
    } else {
      console.log('error submit!', fields)
    }
  })
}
</script>

<style></style>
