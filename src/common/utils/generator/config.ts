export const formConf = {
  formRef: 'elFormRef',
  formModel: 'formData',
  formRules: 'rules',
  labelPosition: 'right',
  labelWidth: 120,
  span: 24,
  size: 'default',
  disabled: false,
  gutter: 20,
  unfocusedComponentborder: false,
  formBtns: true
}

export const inputComponents = [
  {
    label: '单行文本',
    tag: 'el-input',
    tagIcon: 'input',
    span: 24,
    defaultValue: undefined,
    required: true,
    placeholder: '请输入',
    regList: [],
    // 以下为组件属性
    maxlength: 180,
    'show-word-limit': false,
    clearable: true,
    disabled: false,
    readonly: false
  },
  {
    label: '多行文本',
    tag: 'el-input',
    tagIcon: 'textarea',
    type: 'textarea',
    placeholder: '请输入',
    defaultValue: undefined,
    required: true,
    regList: [],
    // 以下为组件属性
    autosize: {
      minRows: 4,
      maxRows: 4
    },
    maxlength: 255,
    'show-word-limit': false,
    disabled: false,
    readonly: false
  },
  {
    label: '密码',
    tag: 'el-input',
    tagIcon: 'password',
    placeholder: '请输入',
    defaultValue: undefined,
    regList: [],
    // 以下为组件属性
    'show-password': true,
    maxlength: 32,
    clearable: true,
    disabled: false,
    required: true,
    readonly: false
  },
  {
    label: '计数器',
    tag: 'el-input-number',
    tagIcon: 'number',
    placeholder: '',
    defaultValue: 0,
    regList: [],
    // 以下为组件属性
    min: undefined,
    max: undefined,
    step: 1,
    precision: 0,
    'step-strictly': false,
    required: true,
    style: {
      width: '100%'
    }
  }
]

export const selectComponents = [
  {
    label: '下拉选择',
    tag: 'el-select',
    tagIcon: 'select',
    placeholder: '请选择',
    span: 24,
    defaultValue: undefined,
    regList: [],
    // 以下为组件属性
    multiple: false,
    filterable: false,
    required: true,
    options: [
      { label: '选项一', value: 1 },
      { label: '选项二', value: 2 }
    ]
  },
  {
    label: '级联选择',
    tag: 'el-cascader',
    tagIcon: 'cascader',
    placeholder: '请选择',
    span: 24,
    defaultValue: undefined,
    style: {
      width: '100%'
    },
    regList: [],
    // 以下为组件属性
    separator: '/',
    clearable: false,
    disabled: false,
    props: {
      multiple: false
    },
    required: true,
    filterable: false,
    options: [
      {
        label: '选项一',
        value: 1,
        children: [
          {
            label: '选项二',
            value: 2,
            children: [
              {
                label: '选项三-1',
                value: 3
              },
              {
                label: '选项三-2',
                value: 4
              }
            ]
          }
        ]
      }
    ]
  },
  {
    label: '单选框组',
    tag: 'el-radio-group',
    tagIcon: 'radio',
    placeholder: '请选择',
    span: 24,
    defaultValue: undefined,
    radioType: 'default',
    regList: [],
    // 以下为组件属性
    border: true,
    required: true,
    size: 'default',
    options: [
      { label: '选项一', value: 1 },
      { label: '选项二', value: 2 }
    ]
  },
  {
    label: '多选框组',
    tag: 'el-checkbox-group',
    tagIcon: 'checkbox',
    span: 24,
    defaultValue: undefined,
    checkboxType: 'default',
    regList: [],
    // 以下为组件属性
    border: true,
    required: true,
    size: 'default',
    options: [
      { label: '选项一', value: 1 },
      { label: '选项二', value: 2 }
    ]
  },
  {
    label: '开关',
    tag: 'el-switch',
    tagIcon: 'switch',
    placeholder: '请选择',
    span: 24,
    defaultValue: undefined,
    regList: [],
    // 以下为组件属性
    required: true,
    'active-text': '是',
    'inactive-text': '否',
    'active-color': '#409EFF',
    'inactive-color': '#DCDFE6'
  },
  {
    label: '滑块',
    tag: 'el-slider',
    tagIcon: 'slider',
    placeholder: '请选择',
    span: 24,
    defaultValue: undefined,
    regList: [],
    // 以下为组件属性
    min: 0,
    max: 100,
    required: true,
    step: 1
  },
  {
    label: '时间选择',
    tag: 'el-time-picker',
    tagIcon: 'time',
    defaultValue: null,
    span: 24,
    regList: [],
    // 以下为组件属性
    required: true,
    'arrow-control': false, // 默认情况下通过鼠标滚轮进行选择，打开arrow-control属性则通过界面上的箭头进行选择。
    'picker-options': {
      selectableRange: '00:00:00-23:59:59'
    },
    style: {
      width: '100%'
    },
    format: 'HH:mm:ss',
    'value-format': 'HH:mm:ss'
  },
  {
    label: '时间范围',
    tag: 'el-time-picker',
    tagIcon: 'time-range',
    defaultValue: null,
    span: 24,
    regList: [],
    // 以下为组件属性
    format: 'HH:mm:ss',
    'is-range': true,
    required: true,
    style: {
      width: '100%'
    },
    'range-separator': '至',
    'start-placeholder': '开始时间',
    'end-placeholder': '结束时间',
    'value-format': 'HH:mm:ss'
  },
  {
    label: '日期选择',
    tag: 'el-date-picker',
    tagIcon: 'date',
    defaultValue: null,
    span: 24,
    regList: [],
    // 以下为组件属性
    style: {
      width: '100%'
    },
    type: 'date',
    'value-format': 'YYYY-MM-DD',
    format: 'YYYY-MM-DD',
    required: true,
    placeholder: '请选择日期'
  },
  {
    label: '日期范围',
    tag: 'el-date-picker',
    tagIcon: 'date-range',
    defaultValue: null,
    span: 24,
    regList: [],
    // 以下为组件属性
    style: {
      width: '100%'
    },
    type: 'daterange',
    'range-separator': '至',
    'start-placeholder': '开始时间',
    'end-placeholder': '结束时间',
    'value-format': 'YYYY-MM-DD',
    placeholder: '请选择日期范围',
    required: true
  },
  {
    label: '评分',
    tag: 'el-rate',
    tagIcon: 'rate',
    span: 24,
    defaultValue: undefined,
    regList: [],
    // 以下为组件属性
    max: 5,
    required: true,
    'allow-half': true, // 半选
    'show-text': true,
    clearable: true,
    disabled: false,
    'score-template': '{value} 分'
  },
  {
    label: '颜色选择',
    tag: 'el-color-picker',
    tagIcon: 'color',
    span: 24,
    defaultValue: undefined,
    regList: [],
    // 以下为组件属性
    size: 'default'
  },
  {
    label: '上传',
    tag: 'el-upload',
    tagIcon: 'upload',
    style: {
      width: '100%'
    },
    span: 24,
    defaultValue: undefined,
    fileSize: 2,
    sizeUnit: 'MB',
    regList: [],

    action: 'https://jsonplaceholder.typicode.com/posts/',
    required: true,
    name: 'file111',
    'list-type': 'text',
    'auto-upload': true,
    method: 'post',
    multiple: true,
    default: true,
    trigger: '点击上传',
    tip: true
  }
]

export const layoutComponents = [
  {
    label: '行容器',
    tag: 'el-row',
    tagIcon: 'row',
    layout: 'rowFormItem',
    // 以下为组件属性
    type: 'default',
    justify: 'start',
    align: 'top'
  },
  {
    label: '按钮',
    tag: 'el-button',
    tagIcon: 'button',
    layout: 'colFormItem',
    // 以下为组件属性
    default: '主要按钮',
    type: 'primary',
    icon: 'search',
    disabled: false
  }
]

// 组件rule的触发方式，无触发方式的组件不生成rule
export const trigger = {
  'el-input': 'blur',
  'el-input-number': 'blur',
  'el-select': 'change',
  'el-radio-group': 'change',
  'el-checkbox-group': 'change',
  'el-cascader': 'change',
  'el-time-picker': 'change',
  'el-date-picker': 'change',
  'el-rate': 'change'
}
