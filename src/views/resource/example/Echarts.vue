<template>
  <div>
    <el-button type="primary" @click="handleRefresh">刷新数据</el-button>
    <div class="echart-warpper mt-10 pb-10">
      <el-row :gutter="10">
        <el-col :span="12">
          <el-card header="折线图示例">
            <LineCharts :data="lineData" unit="条" height="300px"></LineCharts>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card header="折线图示例-使用RenderCharts实现">
            <RenderCharts :data="lineData" :options="lineOptions" unit="条" height="300px"></RenderCharts>
          </el-card>
        </el-col>
        <el-col :span="24" class="mt-10">
          <el-card header="柱状图示例">
            <BarCharts :data="lineData" unit="条" height="300px"></BarCharts>
          </el-card>
        </el-col>
        <el-col :span="8" class="mt-10">
          <el-card header="环形图示例-常规布局形式">
            <PieCharts :data="pieData" unit="条" height="300px"></PieCharts>
          </el-card>
        </el-col>
        <el-col :span="8" class="mt-10">
          <el-card header="环形图示例-左右分布布局形式">
            <LoopPieCharts :data="pieData" unit="条" height="300px"></LoopPieCharts>
          </el-card>
        </el-col>
        <el-col :span="8" class="mt-10">
          <el-card header="环形图示例-左右分布布局形式">
            <LoopPieCharts :data="pieData" type="half" unit="条" height="300px"></LoopPieCharts>
          </el-card>
        </el-col>
        <el-col :span="12" class="mt-10">
          <el-card header="横向柱状图示例">
            <ReverseBarCharts :data="reverseBarData" unit="条" height="300px"></ReverseBarCharts>
          </el-card>
        </el-col>
        <el-col :span="12" class="mt-10">
          <el-card header="中国地图示例">
            <ChinaCharts :data="chinaData" height="300px" unit="个"></ChinaCharts>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { deepClone } from '@/common/utils'
import { ref } from 'vue'
import { lineOptions as commonLineOptions } from './options'

const getRandomData = () => Math.round(Math.random() * 500)

const lineData = ref<any>({})
const lineOptions = ref<any>(deepClone(commonLineOptions))
const reverseBarData = ref({})
const pieData = ref<any[]>([])
const chinaData = ref<any[]>([])

function handleRefresh() {
  lineData.value = {}
  lineOptions.value = deepClone(commonLineOptions)
  reverseBarData.value = {}
  pieData.value = []
  chinaData.value = []
  setTimeout(() => {
    lineData.value = {
      keys: ['2022-01-23 19:20:23', '2022-02-23 19:20:23', '2022-03-23 19:20:23', '2022-04-23 19:20:23', '2022-05-23 19:20:23', '2022-06-23 19:20:23', '2022-07-23 19:20:23'],
      values: [
        { name: '测试人员1', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员2', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员3', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员4', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员5', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员6', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员7', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] }
      ]
    }
    const legendData: any[] = []
    const series: any[] = []
    lineData.value.values.forEach(item => {
      const { name, data } = item
      legendData.push(name)
      series.push({
        name,
        type: 'line',
        smooth: true,
        symbol: 'none', //取消折点圆圈
        data,
        emphasis: {
          focus: 'series'
        }
      })
    })
    lineOptions.value.legend.data = legendData
    lineOptions.value.xAxis[0].data = lineData.value.keys.map(item => item.replace(' ', '\n'))
    lineOptions.value.series = series
    reverseBarData.value = {
      keys: ['2022-01-23 19:20:23', '2022-02-23 19:20:23', '2022-03-23 19:20:23', '2022-04-23 19:20:23', '2022-05-23 19:20:23', '2022-06-23 19:20:23'],
      values: [
        { name: '测试人员1', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] },
        { name: '测试人员2', data: [getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData(), getRandomData()] }
      ]
    }
    pieData.value = [
      { key: 'test1', value: getRandomData() },
      { key: 'test2', value: getRandomData() },
      { key: 'test3', value: getRandomData() },
      { key: 'test4', value: getRandomData() },
      { key: 'test5', value: getRandomData() }
    ]
    chinaData.value = [
      { key: '北京市', value: getRandomData() },
      { key: '上海市', value: getRandomData() },
      { key: '天津市', value: getRandomData() },
      { key: '山东省', value: getRandomData() },
      { key: '福建省', value: getRandomData() },
      { key: '内蒙古自治区', value: getRandomData() },
      { key: '台湾省', value: getRandomData() }
    ]
  }, 500)
}

handleRefresh()
</script>

<style scoped lang="scss"></style>
