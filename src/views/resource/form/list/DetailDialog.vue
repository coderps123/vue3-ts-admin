<template>
  <el-dialog v-bind="attrs" :close-on-click-modal="false" destroy-on-close draggable @close="cancel">
    <Parse v-if="Object.keys(config).length" :config="config" @submit="submit"></Parse>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="confirm">确定</el-button>
        <el-button @click="cancel"> 取消 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<script setup lang="ts">
import { useAttrs, ref } from 'vue'
import Parse from '../parse'
import { getFormDetail } from '@/services/resource'

const props = defineProps({
  data: {
    type: Object,
    default: () => {}
  }
})
const emits = defineEmits(['update:model-value'])
const attrs = useAttrs()

const config = ref<any>({})
async function getData(id) {
  const res = await getFormDetail(id)
  if (res.success) {
    config.value = JSON.parse(res.data.content)
  }
}
props.data.id && getData(props.data.id)

function submit(formData) {
  console.log('submit: ', formData)
}

async function confirm() {
  cancel()
}

function cancel() {
  emits('update:model-value', false)
}
</script>
<style scoped></style>
