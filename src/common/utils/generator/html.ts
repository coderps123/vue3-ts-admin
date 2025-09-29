let confGlobal
let everySpanIs24: boolean = false

// 每个 item 的 span 都为24的话，就不用 el-col 包裹了
function colWrapper(element, str) {
  if (everySpanIs24) return str
  return `
	<el-col :span="${element.span}">
		${str}
	</el-col>`
}

const layout = {
  colFormItem(element) {
    const { label, vModel } = element
    let labelWidth: string = ''
    if (element.labelWidth && element.labelWidth !== confGlobal.labelWidth) {
      labelWidth = `label-width="${element.labelWidth}"`
    }
    const required = element.required ? 'required' : ''
    let str: string = `
			<el-form-item label="${label}" prop="${vModel}" ${labelWidth} ${required}>
				${tags[element.tag](element)}
			</el-form-item>`
    str = colWrapper(element, str)
    return str
  },
  rowFormItem(element) {
    const gutter = element.gutter ? `:gutter="${element.gutter}"` : ''
    const type = element.type === 'default' ? '' : `type="${element.type}"`
    const justify = element.type === 'default' ? '' : `justify="${element.justify}"`
    const align = element.type === 'default' ? '' : `align="${element.align}"`
    const child = (element.children || []).map(el => layout[el.layout](el))
    let str: string = `
			<el-row ${gutter} ${type} ${justify} ${align}>
				${child.join('\n')}
			</el-row>
		`
    str = colWrapper(element, str)
    return str
  }
}

const tags = {
  'el-input': el => {
    const { vModel, placeholder, clearable, disabled, width } = attrBuilder(el)
    const maxlength = el.maxlength ? `:maxlength="${el.maxlength}"` : ''
    const showWordLimit = el['show-word-limit'] ? 'show-word-limit' : ''
    const readonly = el.readonly ? 'readonly' : ''
    const showPassword = el['show-password'] ? 'show-password' : ''
    const type = el.type ? `type="${el.type}"` : ''
    const autosize = el.autosize && el.autosize.minRows ? `:autosize="{ minRows: ${el.autosize.minRows}, maxRows: ${el.autosize.maxRows} }"` : ''
    return `<${el.tag} ${vModel} ${type} ${autosize} ${placeholder} ${maxlength} ${showWordLimit} ${readonly} ${showPassword} ${clearable} ${disabled} ${width}></${el.tag}>`
  },
  'el-input-number': el => {
    const { vModel, disabled } = attrBuilder(el)
    const min = el.min ? `:min="${el.min}"` : ''
    const max = el.max ? `:max="${el.max}"` : ''
    const step = el.step ? `:step="${el.step}"` : ''
    const stepStrictly = el['step-strictly'] ? 'step-strictly' : ''
    const precision = el.precision ? `:precision="${el.precision}"` : ''
    return `<${el.tag} ${vModel} ${min} ${max} ${step} ${stepStrictly} ${precision} ${disabled}></${el.tag}>`
  },
  'el-select': el => {
    const { vModel, placeholder, clearable, disabled, width } = attrBuilder(el)
    const multiple = el.multiple ? 'multiple' : ''
    const filterable = el.filterable ? 'filterable' : ''
    let child = buildElSelectChild(el)
    if (child) child = `\n${child}\n`
    return `<${el.tag} ${vModel} ${placeholder} ${clearable} ${width} ${multiple} ${filterable} ${disabled}>${child}</${el.tag}>`
  },
  'el-cascader': el => {
    const { vModel, placeholder, clearable, disabled, width } = attrBuilder(el)
    const options = el.options ? `:options="${el.vModel}Options"` : ''
    const separator = el.separator === '/' ? '' : `separator=${el.separator}`
    const filterable = el.filterable ? 'filterable' : ''
    const props = el.props ? `:props="${el.vModel}Props"` : ''
    const showAllLevels = el['show-all-levels'] ? '' : ':show-all-levels="false"'
    return `<${el.tag} ${vModel} ${options} ${placeholder} ${clearable} ${width} ${separator} ${props} ${showAllLevels} ${filterable} ${disabled}></${el.tag}>`
  },
  'el-radio-group': el => {
    const { vModel, disabled } = attrBuilder(el)
    let child = buildElRadioGroupChild(el)
    if (child) child = `\n${child}\n`
    return `<${el.tag} ${vModel} ${disabled}>${child}</${el.tag}>`
  },
  'el-checkbox-group': el => {
    const { vModel, disabled } = attrBuilder(el)
    let child = buildElCheckboxGroupChild(el)
    if (child) child = `\n${child}\n`
    return `<${el.tag} ${vModel} ${disabled}>${child}</${el.tag}>`
  },
  'el-switch': el => {
    const { vModel, disabled } = attrBuilder(el)
    const activeText = el['active-text'] ? `active-text="${el['active-text']}"` : ''
    const inactiveText = el['inactive-text'] ? `inactive-text="${el['inactive-text']}"` : ''
    const activeColor = el['active-color'] ? `active-color="${el['active-color']}"` : ''
    const inactiveColor = el['inactive-color'] ? `inactive-color="${el['inactive-color']}"` : ''

    return `<${el.tag} ${vModel} ${disabled} ${activeText} ${inactiveText} ${activeColor} ${inactiveColor}></${el.tag}>`
  },
  'el-slider': el => {
    const { vModel, disabled } = attrBuilder(el)
    const min = el.min ? `:min="${el.min}"` : ''
    const max = el.max ? `:max="${el.max}"` : ''
    const step = el.step ? `:min="${el.step}"` : ''
    const showStops = el['show-stops'] ? 'show-stops' : ''

    return `<${el.tag} ${vModel} ${disabled} ${min} ${max} ${step} ${showStops}></${el.tag}>`
  },
  'el-time-picker': el => {
    const { vModel, disabled, clearable, placeholder, width } = attrBuilder(el)
    const arrowControl = el['arrow-control'] ? 'arrow-control' : ''
    const startPlaceholder = el['start-placeholder'] ? `start-placeholder="${el['start-placeholder']}"` : ''
    const endPlaceholder = el['end-placeholder'] ? `end-placeholder="${el['end-placeholder']}"` : ''
    const rangeSeparator = el['range-separator'] ? `range-separator="${el['range-separator']}"` : ''
    const format = el.format ? `format="${el.format}"` : ''
    const valueFormat = el['value-format'] ? `value-format="${el['value-format']}"` : ''
    const isRange = el['is-range'] ? 'is-range' : ''
    const pickerOptions = el['picker-options'] ? `:picker-options='${JSON.stringify(el['picker-options'])}'` : ''

    return `<${el.tag} ${vModel} ${disabled} ${clearable} ${placeholder} ${width} ${arrowControl} ${startPlaceholder} ${endPlaceholder} ${rangeSeparator} ${format} ${valueFormat} ${isRange} ${pickerOptions}></${el.tag}>`
  },
  'el-date-picker': el => {
    const { vModel, disabled, clearable, placeholder, width } = attrBuilder(el)
    const arrowControl = el['arrow-control'] ? 'arrow-control' : ''
    const startPlaceholder = el['start-placeholder'] ? `start-placeholder="${el['start-placeholder']}"` : ''
    const endPlaceholder = el['end-placeholder'] ? `end-placeholder="${el['end-placeholder']}"` : ''
    const rangeSeparator = el['range-separator'] ? `range-separator="${el['range-separator']}"` : ''
    const format = el.format ? `format="${el.format}"` : ''
    const valueFormat = el['value-format'] ? `value-format="${el['value-format']}"` : ''
    const isRange = el['is-range'] ? 'is-range' : ''
    const type = el.type ? `type="${el.type}"` : ''
    const readonly = el.readonly ? 'readonly' : ''

    return `<${el.tag} ${vModel} ${type} ${disabled} ${clearable} ${placeholder} ${width} ${arrowControl} ${startPlaceholder} ${endPlaceholder} ${rangeSeparator} ${format} ${valueFormat} ${isRange} ${readonly}></${el.tag}>`
  },
  'el-rate': el => {
    const { vModel, disabled, clearable } = attrBuilder(el)
    const size = el.size ? `size="${el.size}"` : ''
    const allowHalf = el['allow-half'] ? 'allow-half' : ''
    const scoreTemplate = el['score-template'] ? `score-template="${el['score-template']}"` : ''
    const showText = el['show-text'] ? 'show-text' : ''
    const showScore = el['show-score'] ? 'show-score' : ''

    return `<${el.tag} ${vModel} ${disabled} ${clearable} ${size} ${allowHalf} ${showScore} ${scoreTemplate} ${showText}></${el.tag}>`
  },
  'el-color-picker': el => {
    const { vModel, disabled } = attrBuilder(el)
    const size = el.size ? `size="${el.size}"` : ''
    const colorFormat = el['color-format'] ? `color-format="${el['color-format']}"` : ''

    return `<${el.tag} ${vModel} ${disabled} ${size} ${colorFormat}></${el.tag}>`
  },
  'el-upload': el => {
    const { disabled } = attrBuilder(el)
    // const vModel = `v-model:file-list="${confGlobal.formModel}.${el.vModel}"`
    const fileList = `:file-list="${confGlobal.formModel}.${el.vModel}"`
    const action = `action="${el.action}"`
    const method = el.method !== 'post' ? `method="${el.method}"` : ''
    const multiple = el.multiple ? 'multiple' : ''
    const listType = el['list-type'] !== 'text' ? `list-type="${el['list-type']}"` : ''
    const name = el.name !== 'file' ? `name="${el.name}"` : ''
    const autoUpload = el.autoUpload ? '' : ':autoUpload="false"'
    const beforeUpload = `:before-upload="${el.vModel}BeforeUpload"`

    let child = buildElUploadChild(el)
    if (child) child = `\n${child}\n`

    return `<${el.tag} ${fileList} ${action} ${disabled} ${method} ${multiple} ${autoUpload} ${listType} ${beforeUpload} ${name}>${child}</${el.tag}>`
  }
}

// 公共属性生成器
function attrBuilder(el) {
  return {
    vModel: `v-model="${confGlobal.formModel}.${el.vModel}"`,
    clearable: el.clearable ? 'clearable' : '',
    placeholder: el.placeholder ? `placeholder="${el.placeholder}"` : '',
    disabled: el.disabled ? 'disabled' : '',
    width: el.style && el.style.width ? ':style="{width: \'100%\'}"' : ''
  }
}

function buildElSelectChild(el) {
  const children: string[] = []
  if (el.options && el.options.length) {
    children.push(`<el-option v-for="(item, index) in ${el.vModel}Options" :key="index" :label="item.label" :value="item.value" :disabled="item.disabled"></el-option>`)
  }
  return children.join('\n')
}
function buildElRadioGroupChild(el) {
  const children: string[] = []
  const tag = el.radioType === 'button' ? 'el-radio-button' : 'el-radio'
  const border = el.border ? 'border' : ''
  if (el.options && el.options.length) {
    children.push(`<${tag} v-for="(item, index) in ${el.vModel}Options" :key="index" :label="item.value" :disabled="item.disabled" ${border}>{{ item.label }}</${tag}>`)
  }
  return children.join('\n')
}
function buildElCheckboxGroupChild(el) {
  const children: string[] = []
  const tag = el.checkboxType === 'button' ? 'el-checkbox-button' : 'el-checkbox'
  const border = el.border ? 'border' : ''
  if (el.options && el.options.length) {
    children.push(`<${tag} v-for="(item, index) in ${el.vModel}Options" :key="index" :label="item.value" :disabled="item.disabled" ${border}>{{ item.label }}</${tag}>`)
  }
  return children.join('\n')
}
function buildElUploadChild(el) {
  const children: string[] = []
  const disabled = el.disabled ? 'disabled' : ''
  if (el.default) {
    if (!el['auto-upload']) {
      children.push(`
        <el-button type="success" ${disabled} style="margin: -7px 0 0 6px;">
          更新到服务器
        </el-button>
      `)
    }
  }
  if (el.trigger) {
    if (el['list-type'] === 'picture-card') {
      children.push(`
        <template #trigger>
          <el-icon>
            <UploadFilled />
          </el-icon>
        </template>
      `)
    } else {
      children.push(`
        <template #trigger>
          <el-button type="primary" ${disabled}>
            <el-icon style="margin-right: 6px">
              <UploadFilled />
            </el-icon>
            ${el.trigger}
          </el-button>
        </template>
      `)
    }
  }
  if (el.tip) {
    children.push(`
      <template #tip>
        <div class="el-upload__tip">
          只能上传不超过 ${el.fileSize} ${el.sizeUnit} 的 ${el.accept ? el.accept : ''} 文件
        </div>
      </template>
    `)
  }
  return children.join('\n')
}

function buildFormTemplate(conf, child, type, buildFormBtns) {
  const getChild = conf => {
    if (everySpanIs24) return child
    return `
			<el-row :gutter="${conf.gutter}">
				${child}
			</el-row>
		`
  }
  const ref = conf.formRef ? `ref="${conf.formRef}"` : ''
  const model = conf.formModel ? `:model="${conf.formModel}"` : ''
  const rules = conf.formRules ? `:rules="${conf.formRules}"` : ''
  const labelWidth = conf.labelWidth ? `label-width="${conf.labelWidth}px"` : ''
  const labelPosition = conf.labelPosition && conf.labelPosition !== 'right' ? `label-position="${conf.labelPosition}"` : ''
  const size = conf.size && conf.size !== 'default' ? `size="${conf.size}"` : ''
  const disabled = conf.disabled ? 'disabled' : ''
  const str: string = `
		<el-form ${ref} ${model} ${rules} ${labelPosition} ${labelWidth} ${size} ${disabled}>
			${getChild(conf)}
      ${buildFormBtns(conf, type)}
		</el-form>
	`
  return str
}

export default function useBuildExport(formData, type, buildFormBtns, dialogWrapper) {
  confGlobal = undefined
  everySpanIs24 = false
  const { fields = [], formConf } = formData

  confGlobal = formConf
  everySpanIs24 = fields.every(element => element.span === 24)
  const htmlList = fields.map(element => layout[element.layout](element))
  const htmlStr = htmlList.join('\n')
  let temp: string = buildFormTemplate(formConf, htmlStr, type, buildFormBtns)

  if (type === 'dialog') {
    temp = dialogWrapper(formConf, temp)
  }
  return temp
}
