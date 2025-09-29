<template>
  <el-dialog v-bind="attrs" :close-on-click-modal="false" draggable>
    <el-form ref="ruleFormRef" :model="formData" label-width="120px" status-icon>
      <el-form-item label="生成类型：" prop="type" required>
        <el-radio-group v-model="formData.type">
          <el-radio-button label="page">页面</el-radio-button>
          <el-radio-button label="dialog">弹窗</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="代码版本：" prop="version" required>
        <el-radio-group v-model="formData.version">
          <el-radio-button label="vue3">vue3</el-radio-button>
          <el-radio-button label="composition-api">composition-api</el-radio-button>
          <el-radio-button label="vue2">vue2</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="文件名称：" prop="fileName" required v-if="showFileName">
        <el-input v-model="formData.fileName" placeholder="请输入文件名称">
          <template #append>.vue</template>
        </el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="confirm(ruleFormRef)">生成</el-button>
        <el-button @click="close"> 取消 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, ref, useAttrs } from 'vue'
import type { FormInstance } from 'element-plus'

const emit = defineEmits(['update:model-value', 'confirm'])
const attrs = useAttrs()

const props = defineProps({
  showFileName: {
    type: Boolean,
    default: false
  }
})

const formData = reactive({
  type: 'page',
  version: 'vue3',
  fileName: +new Date(),
  ...props
})

console.log(formData)

const ruleFormRef = ref<FormInstance>()
async function confirm(formEl: FormInstance | undefined) {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      emit('confirm', formData)
      close()
    } else {
      console.log('error submit!', fields)
    }
  })
}

function close() {
  emit('update:model-value', false)
}
</script>

<style></style>
