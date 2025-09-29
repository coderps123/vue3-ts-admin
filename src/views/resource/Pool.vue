<template>
  <el-button type="primary">test</el-button>
  <TextTsx></TextTsx>
</template>
<script setup lang="ts">
import TextTsx from './TextTsx.vue'

defineProps({
  buttonParams: {
    type: Object,
    default: () => {}
  },
  routerParams: {
    type: Object,
    default: () => {}
  }
})
</script>
<style scoped></style>
