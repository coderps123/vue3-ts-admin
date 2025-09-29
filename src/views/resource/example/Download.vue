<template>
  <div>
    <el-button @click="handleDownload1">下载Excel</el-button>
    <el-button @click="handleDownload2">下载Rtf</el-button>
    <el-button @click="handleDownload3">下载Png</el-button>
  </div>
</template>

<script lang="ts" setup>
import { downloadExcel, downloadDocs, downloadPng } from '@/services/resource'
import { downloadFile } from '@/common/utils'
async function handleDownload1() {
  const res = await downloadExcel({ test: 'test data' })
  if (res.success) {
    downloadFile(res.data, '测试下载Excel.xlsx', 'xlsx')
  }
}
async function handleDownload2() {
  const res = await downloadDocs({ test: 'test data' })
  if (res.success) {
    downloadFile(res.data, '测试下载Rtf.rtf', 'rtf')
  }
}
async function handleDownload3() {
  const res = await downloadPng({ test: 'test data' })
  if (res.success) {
    downloadFile(res.data, '测试下载Png.png', 'png')
  }
}
</script>

<style></style>
