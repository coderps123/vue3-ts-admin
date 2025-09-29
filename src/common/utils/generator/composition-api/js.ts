import useBuildExport from '../js'

function mixinMethod(formConf, type) {
  const list: any = []
  const mixins = {
    page: formConf.formBtns
      ? {
          submitForm: `async function submitForm(formEl) {
            if (!formEl) return
            await formEl.validate(async (valid, fields) => {
              if (valid) {
                console.log('success submit!', fields)
              } else {
                console.log('error submit!', fields)
              }
            })
          }`,
          resetForm: `function resetForm(formEl) {
            if (!formEl) return
            formEl.resetFields()
          }`
        }
      : null,
    dialog: {
      confirm: `async function confirm(formEl) {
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
        context.emit('update:visible', false)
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

function buildExport(formConf, type, dataList, ruleList, optionList, propsList, methodList) {
  const str: string = `
  import { ref, reactive, defineComponent } from '@vue/composition-api'
  
  ${[...optionList, ...propsList].map(item => `const ${item.key} = ${item.value}`).join('\n')}

  export default defineComponent({
    props: {},
    setup(props, context) {
      const ${formConf.formRef} = ref(null)
      const ${formConf.formModel} = reactive({
        ${dataList.map(item => `${item.key}: ${item.value},`).join('\n')}
      })
      const ${formConf.formRules} = reactive({
        ${ruleList.map(item => `${item.key}: ${item.value},`).join('\n')}
      })

      ${methodList.map(method => method.value).join('\n')}

      return {
        ${formConf.formRef},
        ${formConf.formModel},
        ${formConf.formRules},
        ${[...optionList, ...propsList].map(item => item.key).join(',\n')},
        ${methodList.map(method => method.key).join(',\n')}
      }
    }
  })
`
  return str
}

export function makeUpJs(formData, type) {
  return useBuildExport(formData, type, mixinMethod, buildExport)
}
