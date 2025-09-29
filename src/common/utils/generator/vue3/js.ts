import useBuildExport from '../js'

function mixinMethod(formConf, type) {
  const list: any = []
  const mixins = {
    page: formConf.formBtns
      ? {
          submitForm: `async function submitForm(formEl: FormInstance | undefined) {
            if (!formEl) return
            await formEl.validate(async (valid, fields) => {
              if (valid) {
                console.log('success submit!', fields)
              } else {
                console.log('error submit!', fields)
              }
            })
          }
          `,
          resetForm: `function resetForm(formEl: FormInstance | undefined) {
            if (!formEl) return
            formEl.resetFields()
          }`
        }
      : null,
    dialog: {
      confirm: `async function confirm(formEl: FormInstance | undefined) {
        if (!formEl) return
        await formEl.validate(async (valid, fields) => {
          if (valid) {
            console.log('success submit!', fields)
          } else {
            console.log('error submit!', fields)
          }
        })
      }`,
      cancel: `function cancel() {
        emits('update:model-value', false)
      }`
    }
  }
  const methods = mixins[type]
  if (methods) {
    Object.keys(methods).forEach(key => {
      list.push({ key, value: methods[key] })
    })
  }
  return list
}

function buildMain(type) {
  return type === 'dialog'
    ? `
    import { ref, reactive, useAttrs } from 'vue'
    import type { FormInstance, FormRules } from 'element-plus'

    const emits = defineEmits(['update:model-value'])
    const attrs = useAttrs()
  
  `
    : `
    import { ref, reactive } from 'vue'
    import type { FormInstance, FormRules } from 'element-plus'
    \n
  `
}

function buildExport(formConf, type, dataList, ruleList, optionList, propsList, methodList) {
  const str: string = `
  ${buildMain(type)}

  const ${formConf.formRef} = ref<FormInstance>()
  const ${formConf.formModel} = reactive({
    ${dataList.map(item => `${item.key}: ${item.value},`).join('\n')}
  })
  const ${formConf.formRules} = reactive<FormRules>({
    ${ruleList.map(item => `${item.key}: ${item.value},`).join('\n')}
  })
  ${[...optionList, ...propsList].map(item => `const ${item.key}: any = ${item.value}`).join('\n')}

  ${methodList.map(method => method.value).join('\n')}
`
  return str
}

export function makeUpJs(formData, type) {
  return useBuildExport(formData, type, mixinMethod, buildExport)
}
