<template>
  <el-dialog v-model="dialog.visible" :title="formData.title" :close-on-click-modal="false" draggable>
    <el-form ref="ruleFormRef" :model="formData" :rules="rules" label-width="120px" status-icon>
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="用户名：" prop="username">
            <el-input v-model="formData.username" placeholder="请输入名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所属角色：" prop="roleIds">
            <el-select v-model="formData.roleIds" placeholder="请输入角色" multiple>
              <el-option v-for="item in roles" :key="item.id" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20" v-if="!formData.id">
        <el-col :span="12">
          <el-form-item label="密码：" prop="password">
            <el-input password show-password v-model="formData.password" autocomplete="new-password" placeholder="请输入密码" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="确认密码：" prop="confirmPassword">
            <el-input password show-password v-model="formData.confirmPassword" placeholder="请再次数据密码" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="描述：" prop="remark">
            <el-input v-model="formData.remark" :autosize="{ minRows: 2, maxRows: 4 }" type="textarea" placeholder="请输入描述" />
          </el-form-item>
        </el-col>
      </el-row>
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
import { createUser, modifyUser, getRole } from '@/services/system'
import { encrypto } from '@/common/utils'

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

const validatePass = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入密码'))
  } else {
    if (formData.confirmPassword !== '') {
      if (!ruleFormRef.value) return
      ruleFormRef.value.validateField('confirmPassword', () => void 0)
    }
    callback()
  }
}

const validateConfirmPassword = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入确认密码'))
  } else if (value !== formData.password) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

const rules = reactive<FormRules>({
  username: [
    { required: true, message: '名称不能为空', trigger: undefined },
    { min: 2, max: 20, message: '长度应在 2 到 20 之间', trigger: undefined }
  ],
  roleIds: [{ required: true, message: '角色不能为空', trigger: undefined }],
  password: [
    { required: true, message: '请输入密码', trigger: undefined },
    { validator: validatePass, trigger: undefined }
  ],
  confirmPassword: [
    { required: true, message: '请输入确认密码', trigger: undefined },
    { validator: validateConfirmPassword, trigger: undefined }
  ]
})

const formData = reactive({
  username: '',
  remark: '',
  roleIds: [],
  confirmPassword: '',
  password: '',
  ...props.dialog.data
})

const ruleFormRef = ref<FormInstance>()
async function ok(formEl: FormInstance | undefined) {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      const { id, password, ...rest } = formData
      const params = {
        ...rest,
        id,
        password: !id ? encrypto(password) : undefined
      }
      delete params.confirmPassword
      const http = id ? modifyUser : createUser
      const res = await http(params)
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

const roles = ref<any[]>([])
const getRoles = async () => {
  const res = await getRole({ simple: true })
  if (res.success) {
    roles.value = res.data.list
  }
}

const init = () => {
  getRoles()
}
init()
</script>

<style></style>
