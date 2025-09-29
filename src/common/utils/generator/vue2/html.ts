import useBuildExport from '../html'

function buildFormBtns(conf, type): string {
  let str: string = ''
  if (conf.formBtns && type === 'page') {
    str = `
      <el-form-item>
        <el-button @click="resetForm('${conf.formRef}')">重置</el-button>
        <el-button type="primary" @click="submitForm('${conf.formRef}')">提交</el-button>
      </el-form-item>
    `
  }
  return str
}

function dialogWrapper(conf, str: string): string {
  return `
    <el-dialog v-bind="$attrs" v-on="$listeners" destroy-on-close :close-on-click-modal="false">
      ${str}
      <template #footer>
        <span class="dialog-footer">
          <el-button type="primary" @click="confirm('${conf.formRef}')">确定</el-button>
          <el-button @click="dialog.visible = false"> 取消 </el-button>
        </span>
      </template>
    </el-dialog>
    `
}

export function vueTemplate(str: string): string {
  return `
		<template>
			${str}
		</template>`
}

export function vueScript(str: string): string {
  return `
		<script>
			${str}
		</script>`
}

export function cssStyle(str: string): string {
  return `
	<style scoped>
		${str}
	</style>`
}

export function makeUpHtml(formData, type) {
  return useBuildExport(formData, type, buildFormBtns, dialogWrapper)
}
