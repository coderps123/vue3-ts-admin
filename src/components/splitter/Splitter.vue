<template>
  <div class="split-pane" ref="splitPaneRef" :class="direction">
    <div class="pane pane-main" :style="paneMainStyle">
      <slot name="main"></slot>
    </div>
    <div :class="['pane-trigger', active ? 'pane-trigger-active' : '']" :style="triggerStyle" @mousedown="handleMouseDown"></div>
    <div class="pane pane-second">
      <slot name="second"></slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'

const emits = defineEmits(['update:paneMainPercent'])

const props = defineProps({
  direction: {
    type: String,
    default: 'row'
  },
  min: {
    type: Number,
    default: 10
  },
  max: {
    type: Number,
    default: 90
  },
  paneMainPercent: {
    type: Number,
    default: 50
  },
  triggerLength: {
    type: Number,
    default: 3
  }
})

const triggerLeftOffset = ref<number>(0) // 鼠标距滑动器左(顶)侧偏移量

// 主要视图的样式
const paneMainStyle = computed(() => `${props.direction === 'row' ? 'width' : 'height'}: calc(${props.paneMainPercent}% - ${props.triggerLength / 2}px)`)
// 主要视图的样式
const triggerStyle = computed(() => `${props.direction === 'row' ? 'width' : 'height'}: ${props.triggerLength}px; cursor: ${props.direction === 'row' ? 'col' : 'row'}-resize;`)

const splitPaneRef = ref<Element | null>(null)
const active = ref<Boolean>(false)
// 按下滑动器
function handleMouseDown(e) {
  active.value = true
  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
  if (props.direction === 'row') {
    triggerLeftOffset.value = e.pageX - e.srcElement.getBoundingClientRect().left
  } else {
    triggerLeftOffset.value = e.pageY - e.srcElement.getBoundingClientRect().top
  }
}

// 按下滑动器后移动鼠标
function handleMouseMove(e) {
  let paneMainPercent: number = 0
  if (!splitPaneRef.value) return
  const clientRect = splitPaneRef.value.getBoundingClientRect()
  if (props.direction === 'row') {
    const offset = e.pageX - clientRect.left - triggerLeftOffset.value + props.triggerLength / 2
    paneMainPercent = (offset / clientRect.width) * 100
  } else {
    const offset = e.pageY - clientRect.top - triggerLeftOffset.value + props.triggerLength / 2
    paneMainPercent = (offset / clientRect.height) * 100
  }
  if (paneMainPercent < props.min) {
    paneMainPercent = props.min
  }
  if (paneMainPercent > props.max) {
    paneMainPercent = props.max
  }
  e.preventDefault() // 必须禁止默认行为，可以禁止移动时选中文字
  emits('update:paneMainPercent', paneMainPercent)
}

// 松开滑动器
function handleMouseUp() {
  active.value = false
  document.removeEventListener('mousemove', handleMouseMove)
}
</script>

<style scoped lang="scss">
.split-pane {
  height: 100%;
  background-color: #ffffff;
  display: flex;
  &.row {
    flex-direction: row;
    .pane {
      height: 100%;
    }
    .pane-trigger {
      height: 100%;
    }
  }
  &.column {
    flex-direction: column;
    .pane {
      width: 100%;
    }
    .pane-trigger {
      width: 100%;
    }
  }
  .pane-main {
    width: 50%;
    background-color: #ffffff;
  }
  .pane-trigger {
    background: #f2f3f4;
    transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
  }
  .pane-trigger-active {
    background: #eaeceb;
    position: relative;
    z-index: 1;
    box-shadow: 0 0 2px #eaeceb;
  }
  .pane-second {
    flex: 1;
    background-color: #ffffff;
  }
}
</style>
