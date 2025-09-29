import { defineComponent, h, type PropType } from 'vue'
import { ElTableColumn } from 'element-plus'
import type { IColumn } from '../types'
import { getValueByObject } from '../../utils'

export default defineComponent({
  props: {
    column: {
      type: Object as PropType<IColumn>,
      default: () => {}
    },
    slots: {
      type: Object,
      default: () => ({})
    }
  },
  setup(props: any) {
    function renderContent() {
      const { column, slots } = props
      if (['selection', 'expand', 'index'].includes(column.type)) return
      return {
        default: ({ row, column: elColumn, $index }: any) => {
          let defaultValue: any = column.prop && (row[column.prop] || getValueByObject(column.prop, row))
          const customRender = slots[column.scopedSlots && column.scopedSlots.customRender] || column.customRender
          if (customRender) {
            const slotProps = { val: defaultValue, record: row, column: elColumn, $index }
            // Vue 3 插槽函数接收一个对象作为参数
            defaultValue = customRender(slotProps)
          }
          return defaultValue || '--'
        }
      }
    }
    const vnode = (
      <ElTableColumn key={props.column.key} {...props.column}>
        {renderContent()}
      </ElTableColumn>
    )
    return () => h(vnode)
  }
})
