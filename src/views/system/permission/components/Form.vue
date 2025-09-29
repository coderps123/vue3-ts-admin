<template>
  <el-form :model="form" ref="ruleFormRef" :rules="rules" label-width="120px" class="pl-10">
    <el-card header="基本信息">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-form-item label="菜单名称：" prop="title">
            <el-input v-model="form.title" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="路径：" prop="path">
            <el-input v-model="form.path" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所属父节点：" prop="parentId">
            <el-cascader style="width: 100%" v-model="form.parentId" :options="treeData" :props="{ label: 'title', value: 'id', checkStrictly: true }" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="是否显示：">
            <el-switch v-model="form.visible" active-text="显示" inactive-text="隐藏" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="图标：">
            <el-select v-model="form.icon" placeholder="请选择" style="width: 100%">
              <el-option v-for="item in icons" :label="item" :value="item" :key="item">
                <span style="float: left">{{ item }}</span>
                <span style="float: right">
                  <el-icon>
                    <component :is="item" />
                  </el-icon>
                </span>
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="排序">
            <el-input type="number" v-model="form.sort" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="重定向路径：">
            <el-input v-model="form.redirect" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="路由名：">
            <el-input v-model="form.name" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="组件名：">
            <el-input v-model="form.component" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="描述：">
            <el-input type="textarea" v-model="form.remark" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-card>
    <el-row :gutter="10">
      <el-col :span="16">
        <el-card header="按钮权限" class="mt-10 mb-10">
          <el-row :gutter="10" v-for="(item, index) in form.buttons" :key="index" class="mb-10">
            <el-col :span="3"><el-input placeholder="key" v-model="item.key" /></el-col>
            <el-col :span="3"><el-input placeholder="label" v-model="item.label" /></el-col>
            <el-col :span="16">
              <el-select v-model="item.roleCodes" multiple placeholder="请选择角色">
                <el-option v-for="item in roles" :key="item.id" :label="item.name" :value="item.code" />
              </el-select>
            </el-col>
            <el-col :span="2"><el-button type="danger" :icon="ElementPlusIconsVue['Delete']" :disabled="form.buttons.length === 1" circle @click="deleteButton(index)" /></el-col>
          </el-row>
          <el-button type="primary" :icon="ElementPlusIconsVue['Plus']" circle @click="addButton" />
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card header="路由参数" class="mt-10 mb-10">
          <el-row :gutter="10" v-for="(item, index) in form.routeParams" :key="index" class="mb-10">
            <el-col :span="10"><el-input placeholder="key" v-model="item.key" /></el-col>
            <el-col :span="10"><el-input placeholder="value" v-model="item.value" /></el-col>
            <el-col :span="4"><el-button type="danger" :icon="ElementPlusIconsVue['Delete']" :disabled="form.routeParams.length === 1" circle @click="deleteParam(index)" /></el-col>
          </el-row>
          <el-button type="primary" :icon="ElementPlusIconsVue['Plus']" circle @click="addParam" />
        </el-card>
      </el-col>
    </el-row>
    <el-button type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
    <el-button>取消</el-button>
  </el-form>
</template>

<script lang="ts" setup>
import { reactive, ref, watch } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { createPermission, modifyPermission, getRole } from '@/services/system'
import { deepClone } from '@/common/utils'

interface IRouterParam {
  key: string
  value: string
}

const emits = defineEmits(['getData'])

const props = defineProps({
  formData: {
    type: Object,
    default: () => {}
  },
  treeData: {
    type: Array,
    default: () => []
  }
})

// [
//   { label: '新增', key: 'add', roleCodes: ['admin', 'web_develop'] }
// ]

const form = ref({
  title: '',
  path: '',
  icon: '',
  visible: true,
  sort: 0,
  redirect: '',
  name: '',
  component: '',
  remark: '',
  parentId: '',
  id: '',
  routeParams: [] as IRouterParam[],
  buttons: [] as any[]
})

const rules = reactive<FormRules>({
  title: [{ required: true, message: '请输出内容', trigger: 'change' }],
  path: [{ required: true, message: '请输出内容', trigger: 'change' }]
})

const icons = Object.keys(ElementPlusIconsVue)

const ruleFormRef = ref<FormInstance>()
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      const { id, parentId = 0, routeParams = [], buttons = [], visible } = form.value
      const http = id ? modifyPermission : createPermission
      const res = await http({
        ...form.value,
        visible: Boolean(visible),
        params: JSON.stringify(routeParams.filter(item => item.key && item.value)),
        buttons: JSON.stringify(buttons.filter(item => item.label && item.key)),
        parentId,
        id: id || undefined
      })
      if (res.success) {
        ElMessage.success('操作成功')
        emits('getData')
      }
    } else {
      ElMessage.error('操作失败')
      console.log('error submit!', fields)
    }
  })
}

function setFormData() {
  form.value = {
    ...form.value,
    ...deepClone(props.formData)
  }
}

// 路由参数
function addParam() {
  form.value.routeParams.push({ key: '', value: '' })
}
function deleteParam(index: number) {
  if (form.value.routeParams.length > 1) {
    form.value.routeParams.splice(index, 1)
  }
}

// 按钮权限
const roles = ref<any[]>([])
const getRoles = async () => {
  const res = await getRole({})
  if (res.success) {
    roles.value = res.data.list
  }
}
getRoles()
function addButton() {
  form.value.buttons.push({ label: '', key: '', roleCodes: [] })
}
function deleteButton(index: number) {
  if (form.value.buttons.length > 1) {
    form.value.buttons.splice(index, 1)
  }
}

watch(
  () => props.formData,
  () => {
    setFormData()
    const { routeParams = [], buttons = [] } = form.value
    if (!routeParams.length) addParam()
    if (!buttons.length) addButton()
  },
  {
    deep: true,
    immediate: true
  }
)
</script>

<style></style>
