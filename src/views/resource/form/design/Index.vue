<template>
  <div class="wrapper" v-loading="loading">
    <div class="left-container">
      <div class="header">
        <div class="logo">
          <img src="@/assets/logo.png" alt="logo" />
          From Generater
        </div>
        <div class="action-bar">
          <el-link :underline="false" type="primary" @click="back">
            <el-icon><CloseBold /></el-icon>
            返回
          </el-link>
          <el-link :underline="false" type="primary" @click="save">
            <el-icon>
              <Plus />
            </el-icon>
            保存
          </el-link>
          <el-link :underline="false" type="primary" @click="download">
            <el-icon>
              <Download />
            </el-icon>
            导出vue文件
          </el-link>
          <el-link :underline="false" type="primary" @click="copy">
            <el-icon>
              <DocumentCopy />
            </el-icon>
            复制代码
          </el-link>
          <el-link :underline="false" type="danger" @click="deleteAll">
            <el-icon>
              <Delete />
            </el-icon>
            清空
          </el-link>
        </div>
      </div>
      <div class="content">
        <div class="left-board">
          <div class="components-list" v-for="item in componentList" :key="item.title">
            <div class="components-title"><svg-icon icon-class="svg-component" />{{ item.title }}</div>
            <draggable
              :list="item.list"
              itemKey="label"
              class="components-draggable"
              :clone="compoentsClone"
              :group="{
                name: 'componentGroup',
                pull: 'clone',
                put: false
              }"
              :sort="false"
              @end="endDraggable"
            >
              <template #item="{ element }">
                <div class="item" @click="addComponent(element)">
                  <svg-icon :icon-class="`svg-${element.tagIcon}`" />
                  <span>{{ element.label }}</span>
                </div>
              </template>
            </draggable>
          </div>
        </div>
        <div class="center-board">
          <el-scrollbar :wrap-style="{ height: '100%' }" :view-style="{ minHeight: '100%' }">
            <el-row :gutter="formConf.gutter" class="center-board-row">
              <el-form class="center-board-form" :label-position="formConf.labelPosition" :label-width="formConf.labelWidth" :size="formConf.size" :disabled="formConf.disabled">
                <draggable :list="resultList" animation="300" itemKey="renderKey" class="center-board-form-draggable" group="componentGroup" :disabled="false">
                  <template #item="{ element }">
                    <draggable-item :element="element" :resultList="resultList" :activeId="activeId" :formConf="formConf" @activeItem="handleActiveItem" @copyItem="handleCopyItem" @deleteItem="handleDeleteItem" />
                  </template>
                </draggable>
              </el-form>
            </el-row>
          </el-scrollbar>
          <div class="emtpy" v-if="!resultList.length">从左侧菜单中拖入或者点选组件进行表单设计</div>
        </div>
      </div>
    </div>
    <RightPanel :activeData="activeData" :formConf="formConf" />
    <CopyTypeDialog v-model="copyDialogVisible" v-if="copyDialogVisible" title="选择生成配置" :showFileName="showFileName" @confirm="copyConfirm" width="30%" />
    <SaveDialog v-model="saveDialog.visible" v-if="saveDialog.visible" :title="saveDialog.title" :data="saveDialog.data" @confirm="saveConfirm" width="30%" />
    <!-- 相当于以下写法 -->
    <!-- <CopyTypeDialog :model-value="copyDialogVisible" @update:model-value="copyDialogVisible = $event" title="选择生成配置" @confirm="copyConfirm" /> -->
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import beautifier from 'js-beautify'
import { beautifierConf } from './utils/utils'
import draggable from 'vuedraggable'
import { formConf as formConfig, inputComponents, selectComponents, layoutComponents } from '@/common/utils/generator/config'
import DraggableItem from './DraggableItem.vue'
import RightPanel from './RightPanel.vue'
import CopyTypeDialog from './CopyTypeDialog.vue'
import SaveDialog from './SaveDialog.vue'
import { deepClone, isEmpty } from '@/common/utils'
import * as generatorVue3 from '@/common/utils/generator/vue3'
import * as generatorVue2 from '@/common/utils/generator/vue2'
import * as generatorCompositionApi from '@/common/utils/generator/composition-api'
import { ElMessageBox, ElMessage } from 'element-plus'
import { saveAs } from 'file-saver'
import useCopy from '@/common/hooks/copy'
import { useRoute, useRouter } from 'vue-router'
import { createForm, updateFrom, getFormDetail } from '@/services/resource'

const route = useRoute()
const router = useRouter()
const id = route.query.id

const resultList = ref<any[]>([])
const isGlobal = ref(100)

const detail = ref<any>({})
const loading = ref(false)
async function getData(id) {
  loading.value = true
  const res = await getFormDetail(id)
  if (res.success) {
    detail.value = res.data
    const { fields, formConf } = JSON.parse(detail.value.content)
    resultList.value = fields
    formConf.value = formConf
    loading.value = false
    handleActiveItem(resultList.value[0])
  }
}

if (id) {
  getData(id)
}

const componentList = [
  {
    title: '输入型组件',
    list: inputComponents
  },
  {
    title: '选择型组件',
    list: selectComponents
  },
  {
    title: '布局型组件',
    list: layoutComponents
  }
]

const tempActiveData = ref({})
function endDraggable(e) {
  if (e.pullMode !== 'clone') return
  handleActiveItem(tempActiveData.value)
}

const formConf = ref(deepClone(formConfig))

function compoentsClone(origin) {
  const clone = deepClone(origin)
  const formId = ++isGlobal.value + `_${Date.now()}`
  clone.formId = formId
  clone.renderKey = +new Date()
  if (!clone.layout) clone.layout = 'colFormItem'
  if (isEmpty(clone.span)) clone.span = formConf.value.span
  if (clone.layout === 'colFormItem') {
    clone.vModel = `field${formId}`
  } else if (clone.layout === 'rowFormItem') {
    if (isEmpty(clone.gutter)) clone.gutter = formConf.value.gutter
    if (isEmpty(clone.children)) clone.children = []
    clone.componentName = `row${formId}`
  }
  tempActiveData.value = clone
  return tempActiveData.value
}

const activeData = ref({})
const activeId = ref('')
function addComponent(element) {
  const clone = compoentsClone(element)
  resultList.value.push(clone)
  handleActiveItem(clone)
}
function handleActiveItem(element) {
  if (element) {
    activeData.value = element
    activeId.value = element.formId
  } else {
    activeData.value = {}
    activeId.value = ''
  }
}
function handleCopyItem(element, list) {
  const clone = compoentsClone(element)
  list.push(clone)
  handleActiveItem(clone)
}
function handleDeleteItem(element, list) {
  const index = list.findIndex(item => item.formId === element.formId)
  if (index === -1) return
  list.splice(index, 1)
  if (list.length) {
    handleActiveItem(list[list.length - 1])
  } else {
    handleActiveItem('')
  }
}
function deleteAll() {
  ElMessageBox.confirm('确定要清空组件?', 'Warning', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    resultList.value = []
    handleActiveItem('')
  })
}

// 组装表单数据
function getAssembleFormData() {
  return {
    fields: deepClone(resultList.value),
    formConf: formConf.value
  }
}
function generator({ type, version }) {
  const formData = getAssembleFormData()
  let html: string = ''
  let script: string = ''
  let css: string = ''
  switch (version) {
    case 'vue3':
      html = generatorVue3.vueTemplate(generatorVue3.makeUpHtml(formData, type))
      script = generatorVue3.vueScript(generatorVue3.makeUpJs(formData, type))
      css = generatorVue3.cssStyle(generatorVue3.makeUpCss(formData))
      break
    case 'vue2':
      html = generatorVue2.vueTemplate(generatorVue2.makeUpHtml(formData, type))
      script = generatorVue2.vueScript(generatorVue2.makeUpJs(formData, type))
      css = generatorVue2.cssStyle(generatorVue2.makeUpCss(formData))
      break
    case 'composition-api':
      html = generatorCompositionApi.vueTemplate(generatorCompositionApi.makeUpHtml(formData, type))
      script = generatorCompositionApi.vueScript(generatorCompositionApi.makeUpJs(formData, type))
      css = generatorCompositionApi.cssStyle(generatorCompositionApi.makeUpCss(formData))
      break
    default:
      break
  }
  const code = beautifier.html(html + script + css, beautifierConf.html)
  console.log('formData', JSON.stringify(formData))
  return code
}
const copyDialogVisible = ref<Boolean>(false)
const showFileName = ref(false)
function download() {
  copyDialogVisible.value = true
  showFileName.value = true
}
function copy() {
  copyDialogVisible.value = true
  showFileName.value = false
}
function copyConfirm(option) {
  const { showFileName, fileName } = option
  const code = generator(option)
  if (showFileName) {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' })
    saveAs(blob, fileName + '.vue')
  } else {
    useCopy(code)
  }
}

/** 保存功能 */
const saveDialog = ref({
  visible: false,
  data: {},
  title: ''
})
function save() {
  if (id) {
    const { id, name, remark } = detail.value
    saveDialog.value.data = { id, name, remark }
    saveDialog.value.title = '编辑表单'
  } else {
    saveDialog.value.data = {}
    saveDialog.value.title = '添加表单'
  }
  saveDialog.value.visible = true
}
async function saveConfirm(option) {
  const formData = getAssembleFormData()
  const content: string = JSON.stringify(formData)
  const http = id ? updateFrom : createForm
  const data = {
    ...option,
    content
  }
  const res = await http(data)
  if (res.success) {
    ElMessage.success(res.message)
    saveDialog.value.visible = false
    router.push({
      name: 'FormList'
    })
  }
}

function back() {
  router.push({
    name: 'FormList'
  })
}
</script>

<style lang="scss" scoped>
.wrapper {
  display: flex;
  border: 1px solid #f0f0f0;

  .left-container {
    flex: 1;

    .header {
      display: flex;
      justify-content: space-between;
      padding: 0 10px;
      border-bottom: 1px solid #f0f0f0;
      align-items: center;
      height: 45px;

      .logo {
        display: flex;
        align-items: center;
        font-size: 20px;
        color: rgb(0, 197, 247);

        img {
          width: 200px;
          margin-right: 10px;
        }
      }

      .action-bar {
        .el-link {
          margin-left: 10px;
        }
      }
    }

    .content {
      display: flex;
      height: calc(100% - 45px);

      .left-board {
        width: 260px;
        border-right: 1px solid #f0f0f0;
        padding: 10px;

        .components-list {
          .components-title {
            // background: rgb(235, 164, 164);
            margin-bottom: 10px;
            margin-top: 10px;
            padding-left: 4px;
            display: flex;
            justify-content: flex-start;
            align-items: center;

            .svg-icon {
              margin-right: 4px;
            }
          }

          .components-draggable {
            display: flex;
            flex-wrap: wrap;
            margin-bottom: 20px;

            .item {
              width: 48%;
              background-color: #f6f7ff;
              padding: 8px 10px;
              font-size: 12px;
              cursor: move;
              border: 1px dashed #f6f7ff;
              border-radius: 3px;
              margin: 1%;
              display: flex;
              align-items: center;

              .svg-icon {
                margin-right: 4px;
                width: 18px;
                height: 18px;
              }

              &:hover {
                border: 1px dashed #787be8;
                color: #787be8;
              }
            }
          }
        }
      }

      .center-board {
        flex: 1;

        :deep(.center-scrollbar) {
          height: 100%;
          overflow-x: hidden;
        }

        .center-board-row {
          padding: 0 5px;
          height: 100%;
          width: 100%;
          box-sizing: border-box;
          margin-left: 0 !important;

          .center-board-form {
            width: 100%;
            height: 100%;

            .center-board-form-draggable {
              display: flex;
              flex-wrap: wrap;
              align-content: start;
              width: 100%;
              padding-bottom: 20px;
              min-height: calc(100vh - 45px - 10px - 46px - 60px - 12px);
            }
          }
        }
      }
    }
  }
}

.emtpy {
  color: cornflowerblue;
  font-size: 20px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 1em;
  line-height: 1em;
  width: fit-content;
}
</style>
