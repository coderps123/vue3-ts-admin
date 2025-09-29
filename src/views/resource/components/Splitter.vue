<template>
  <div>
    <Splitter v-model:paneMainPercent="firstPaneMainPercent" class="splitter">
      <template #main>
        <div style="height: 100%; width: 100%">pane1</div>
      </template>
      <template #second>
        <Splitter v-model:paneMainPercent="secondPaneMainPercent" direction="column">
          <template #main>
            <Splitter v-model:paneMainPercent="threePaneMainPercent" direction="row">
              <template #main>
                <div style="height: 100%; width: 100%">pane2-1-1</div>
              </template>
              <template #second>
                <div style="height: 100%; width: 100%">pane2-2-2</div>
              </template>
            </Splitter>
          </template>
          <template #second>
            <div style="height: 100%; width: 100%">pane2-2</div>
          </template>
        </Splitter>
      </template>
    </Splitter>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'

const firstPaneMainPercent = ref<Number>(50)
const secondPaneMainPercent = ref<Number>(50)
const threePaneMainPercent = ref<Number>(50)
</script>

<style scoped lang="scss">
.splitter {
  border: 1px solid #f0f0f0;
}
</style>
