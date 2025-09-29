<template>
  <div class="not-found">
    <h1 class="code">404</h1>
    <div class="title">抱歉，您所访问的页面不存在</div>
    <div class="back">
      <el-button type="primary" :icon="Back" @click="boBack"> 返回首页 </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Back } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const router = useRouter()
function boBack() {
  router.replace({
    name: 'Home'
  })
}
</script>

<style scoped lang="scss">
.not-found {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  .back {
    margin-top: 10px;
  }
}
</style>
