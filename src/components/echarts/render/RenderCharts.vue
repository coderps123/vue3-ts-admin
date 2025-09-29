<template>
  <div class="echart-container" ref="containerRef" :style="{ width, height }">
    <div v-if="!noData" :id="id" style="width: 100%; height: 100%"></div>
    <el-empty v-else :image-size="100"></el-empty>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import useEchart, { props as commonProps } from '../../hooks/echarts/useEchart'
import { merge } from 'lodash'

const props = defineProps({
  ...commonProps,
  getOption: {
    type: Function,
    default: () => {}
  },
  noData: {
    type: Boolean,
    default: true
  }
})

const { id, chart, containerRef } = useEchart(props, updateChart)

const noData = computed(() => props.noData && !props.options?.series?.length)

function updateChart() {
  if (noData.value) {
    chart.value = null
    return
  }
  const option = props.getOption()
  chart.value && chart.value.setOption(merge(option, props.options), true)
}
</script>

<style scoped lang="scss">
.el-empty {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 0;
}
</style>
