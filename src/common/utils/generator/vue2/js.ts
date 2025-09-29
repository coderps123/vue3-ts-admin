import useBuildExport from '../js'

function mixinMethod(formConf, type) {
  const list: any = []
  const mixins = {
    page: formConf.formBtns
      ? {
          submitForm: `submitForm(formName) {
            this.$refs[formName].validate((valid) => {
              if (valid) {
                alert('submit!');
              } else {
                console.log('error submit!!');
                return false;
              }
            })
          },`,
          resetForm: `resetForm(formName) {
            this.$refs[formName].resetFields()
          },`
        }
      : null,
    dialog: {
      confirm: `confirm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            alert('submit!');
          } else {
            console.log('error submit!!');
            return false;
          }
        })
      },`,
      cancel: `cancel() {
        this.$emit('update:visible', false)
      },`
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

function buildExport(conf, type, dataList, ruleList, optionList, propsList, methodList) {
  const str: string = `
  export default {
    components: {},
    props: {},
    data() {
      return {
        ${conf.formModel}: {
					${dataList.map(item => `${item.key}: ${item.value},`).join('\n')}
				},
        ${conf.formRules}: {
					${ruleList.map(item => `${item.key}: ${item.value},`).join('\n')}
        },
				${[...optionList, ...propsList].map(item => `${item.key}: ${item.value},`).join('\n')}
      }
    },
    computed: { },
    watch: { },
    created() { },
    mounted() { },
    methods: {
      ${methodList.map(method => method.value).join('\n')}
    }
  } `
  return str
}

export function makeUpJs(formData, type) {
  return useBuildExport(formData, type, mixinMethod, buildExport)
}
