<template>
  <el-form ref="elFormRef" :model="formData" :rules="rules" label-width="120px">
    <el-form-item label="上传" prop="field101" required>
      <el-upload :file-list="formData.field101" action="https://jsonplaceholder.typicode.com/posts/" multiple name="file111">
        <template #trigger>
          <el-button type="primary">
            <el-icon style="margin-right: 6px">
              <UploadFilled />
            </el-icon>
            点击上传
          </el-button>
        </template>
        <el-button type="success" style="margin: -7px 0 0 6px"> 更新到服务器 </el-button>
        <template #tip>
          <div class="el-upload__tip">只能上传不超过 2 MB 的 文件</div>
        </template>
      </el-upload>
    </el-form-item>
    <el-form-item>
      <el-button @click="resetForm(elFormRef)">重置</el-button>
      <el-button type="primary" @click="submitForm(elFormRef)">提交</el-button>
    </el-form-item>
  </el-form>
</template>
<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'
const elFormRef = ref<FormInstance>()
const formData = reactive({
  field101: undefined
})
const rules = reactive<FormRules>({})
async function submitForm(formEl: FormInstance | undefined) {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      console.log('success submit!', fields)
    } else {
      console.log('error submit!', fields)
    }
  })
}

function resetForm(formEl: FormInstance | undefined) {
  if (!formEl) return
  formEl.resetFields()
}
</script>
<style scoped>
.el-upload__tip {
  line-height: 1.2;
}
</style>
