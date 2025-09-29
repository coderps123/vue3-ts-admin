export interface IColumn {
  type?: 'selection' | 'expand' | 'index'
  label: string
  prop: string
  hidden?: boolean
  disabled?: boolean
  checked?: boolean
  key?: string
  scopedSlots?: { customRender: string }
  customRender?: Function
  showOverflowTooltip?: boolean
}

export interface ISearchConfig {
  type: 'Const' | 'Input' | 'Select' | 'DateTimeRange' | 'DateRange' | 'Date' | 'Cascader' | 'CustomRender' | 'NumberInput'
  label?: string
  key: any
  data?: Array<any>
  api?: any
  initValue?: any
  disabled?: Boolean
  props?: any
  nativeType?: String

  filterable?: Boolean
  allowCreate?: Boolean
  multiple?: Boolean
}

export interface IParams {
  page: number
  size: number
  sort?: string
}
