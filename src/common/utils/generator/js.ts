import { trigger } from './config'

export default function useBuildExport(formData, type, mixinMethod, buildExport) {
  const { fields = [], formConf } = formData

  const dataList = []
  const ruleList = []
  const optionList = []
  const propsList = []
  const methodList = mixinMethod(formConf, type)

  fields.forEach(el => {
    buildAttributes(el, dataList, ruleList, optionList, propsList, methodList)
  })
  return buildExport(formConf, type, dataList, ruleList, optionList, propsList, methodList)
}

function buildAttributes(el, dataList, ruleList, optionList, propsList, methodList) {
  buildData(el, dataList)
  buildRules(el, ruleList)

  if (el.options && el.options.length) {
    buildOptions(el, optionList)
  }
  if (el.props) {
    buildProps(el, propsList)
  }

  if (el.tag === 'el-upload') {
    // methodList.push(buildBeforeUpload(el))
    // if (!el['auto-upload']) {
    //   methodList.push(buildSubmitUpload(el))
    // }
  }

  if (Array.isArray(el.children)) {
    el.children.forEach(item => {
      buildAttributes(item, dataList, ruleList, optionList, propsList, methodList)
    })
  }
}

export function buildData(el, list) {
  if (el.vModel === undefined) return
  let defaultValue: string
  if (typeof el.defaultValue === 'string' && !el.multiple) {
    defaultValue = `'${el.defaultValue}'`
  } else {
    defaultValue = JSON.stringify(el.defaultValue)
  }
  const item = {
    key: el.vModel,
    value: defaultValue
  }
  list.push(item)
}
export function buildRules(el, list) {
  if (el.vModel === undefined || !trigger[el.tag]) return
  const rules: string[] = []
  if (el.required) {
    const message: string = `${el.label}不能为空`
    rules.push(`{ required: true, message: '${message}', trigger: '${trigger[el.tag]}' }`)
  }
  if (Array.isArray(el.regList)) {
    el.regList.forEach(item => {
      item.pattern && rules.push(`{ pattern: '${item.pattern}', message: '${item.message}', trigger: '${trigger[el.tag]}' }`)
    })
  }
  const item = {
    key: el.vModel,
    value: rules.join(',')
  }
  list.push(item)
}
export function buildOptions(el, list) {
  if (el.vModel === undefined) return
  const item = {
    key: `${el.vModel}Options`,
    value: `${JSON.stringify(el.options)}`
  }
  list.push(item)
}
export function buildProps(el, list) {
  if (el.vModel === undefined) return
  const item = {
    key: `${el.vModel}Props`,
    value: `${JSON.stringify(el.props)}`
  }
  list.push(item)
}
