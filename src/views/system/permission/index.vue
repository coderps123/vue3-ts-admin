<template>
  <div class="wrapper">
    <Tree :data="data" :props="{ label: 'title' }" title="权限树" highlight-current>
      <template #operate>
        <el-icon class="icon-add" @click="handleCreate">
          <Plus />
        </el-icon>
      </template>
      <template #default="{ node, data }">
        <span class="custom-tree-node" @click="handleNodeClick(data)">
          <span>{{ node.label }}</span>
          <span>
            <el-icon @click.stop="handleCreate(data)">
              <Plus />
            </el-icon>
            <el-icon @click.stop="handleEdit(data)">
              <Edit />
            </el-icon>
            <el-icon @click.stop="handleDelete(data)">
              <Delete />
            </el-icon>
            <!-- <el-dropdown>
              <el-icon><MoreFilled /></el-icon>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>
                    <el-icon><Plus /></el-icon>
                    新增节点
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <el-icon><Edit /></el-icon>
                    编辑节点
                  </el-dropdown-item>
                  <el-dropdown-item>
                    <el-icon><Delete /></el-icon>
                    删除节点
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown> -->
          </span>
        </span>
      </template>
    </Tree>
    <Form :formData="formData" :disabled="formDisabled" :treeData="data" @getData="getPermissions"></Form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import Tree from './components/Tree.vue'
import Form from './components/Form.vue'
import { getPermission, deletePermission } from '@/services/system'
import { ElMessageBox, ElMessage } from 'element-plus'
import { isEmpty } from '@/common/utils'

const data = ref([])

const getPermissions = async () => {
  const res = await getPermission({ type: 'all' })
  if (res.success) {
    data.value = res.data.list
  }
}
getPermissions()

const formData = ref({}) as any
// 节点点击
function handleNodeClick(data: any) {
  const { params, buttons, visible } = data
  formData.value = {
    ...data,
    visible: !isEmpty(visible),
    routeParams: !isEmpty(params) ? JSON.parse(params) : [],
    buttons: !isEmpty(buttons) ? JSON.parse(buttons) : []
  }
  formDisabled.value = true
}

const formDisabled = ref(true)
function handleCreate(data: any) {
  formData.value = {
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
    routeParams: [],
    buttons: []
  }
  if (data) {
    // 在当前节点下添加节点
    formData.value.parentId = data.id
  } else {
    // 在根节点下添加
    formData.value.parentId = 0
  }
  formDisabled.value = false
}

function handleEdit(data: any) {
  const { params, buttons, visible } = data
  formData.value = {
    ...data,
    visible: !isEmpty(visible),
    routeParams: !isEmpty(params) ? JSON.parse(params) : [],
    buttons: !isEmpty(buttons) ? JSON.parse(buttons) : []
  }
  formDisabled.value = false
}

function handleDelete(data: any) {
  ElMessageBox.confirm('该操作将删除所选权限，是否继续？', 'Warning', {
    type: 'warning'
  }).then(async () => {
    const res = await deletePermission(data.id)
    if (res.success) {
      ElMessage.success(res.message)
      getPermissions()
    }
  })
}
</script>

<style scoped lang="scss">
$primary-color: #409eff;

.wrapper {
  height: 100%;
  width: 100%;
  display: flex;
}

.icon-add {
  color: $primary-color;
  cursor: pointer;
}

.custom-tree-node {
  position: relative;
  width: 100%;
  align-items: center;

  span:last-child {
    display: none;
    position: absolute;
    right: 4px;
    color: $primary-color;

    .el-icon {
      margin: 0 2px;
    }
  }

  &:hover {
    span:last-child {
      display: inline-block;
    }
  }
}
</style>
