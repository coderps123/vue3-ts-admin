<template>
  <svg :class="svgClass" aria-hidden="true" :style="style" v-on="attrs">
    <use :xlink:href="iconName" />
  </svg>
</template>

<script setup lang="ts">
import { defineProps, computed, useAttrs } from 'vue'

const props = defineProps({
  iconClass: {
    type: String,
    required: true
  },
  className: {
    type: String,
    default: ''
  },
  width: {
    type: [String, Number],
    default: ''
  },
  height: {
    type: [String, Number],
    default: ''
  },
  color: {
    type: String,
    default: ''
  }
})

const attrs = useAttrs()

const svgClass = computed(() => `svg-icon ${props.className}`)
const iconName = computed(() => `#icon-${props.iconClass}`)
const style = computed(() => {
  const { width, height, color } = props
  return {
    width,
    height,
    color
  }
})
</script>
<style scoped lang="scss">
.svg-icon {
  height: 1em;
  width: 1em;
  fill: currentColor;
  overflow: hidden;
}
</style>
