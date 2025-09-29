<template>
  <el-dialog v-model="dialog.visible" :title="formData.title"></el-dialog>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'

const props = defineProps({
  dialog: {
    type: Object,
    default: () => {
      return {
        visible: false,
        data: {}
      }
    }
  }
})
const formData = reactive({
  ...props.dialog.data
})
</script>

<style></style>
