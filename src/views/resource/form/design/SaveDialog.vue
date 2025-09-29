<template>
  <el-dialog v-bind="attrs" :close-on-click-modal="false" draggable>
    <el-form ref="ruleFormRef" :model="formData" label-width="120px" status-icon>
      <el-form-item label="表单名称：" prop="name" required>
        <el-input v-model="formData.name" placeholder="请输入名称"></el-input>
      </el-form-item>
      <el-form-item label="描述：" prop="remark">
        <el-input v-model="formData.remark" type="textarea" placeholder="请输入描述"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="confirm(ruleFormRef)">确定</el-button>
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
  data: {
    type: Object,
    default: () => {}
  }
})

const formData = reactive<any>({
  name: '',
  remark: '',
  ...props.data
})

const ruleFormRef = ref<FormInstance>()
async function confirm(formEl: FormInstance | undefined) {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      emit('confirm', formData)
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
