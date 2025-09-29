<script lang="tsx">
import { defineComponent, h, useAttrs } from 'vue'
import Render from '@/common/utils/generator/Render'
import Draggable from 'vuedraggable'
import { Delete, CopyDocument } from '@element-plus/icons-vue'

const compoents = {
  itemBtns(element, list) {
    const attrs = useAttrs()
    const { onCopyItem, onDeleteItem } = attrs as any
    return (
      <div class="item-btn-container">
        <el-icon
          class="copy-btn"
          onClick={event => {
            onCopyItem(element, list)
            event.stopPropagation()
            event.preventDefault()
          }}
        >
          <CopyDocument />
        </el-icon>
        <el-icon
          class="delete-btn"
          onClick={event => {
            onDeleteItem(element, list)
            event.stopPropagation()
            event.preventDefault()
          }}
        >
          <Delete />
        </el-icon>
      </div>
    )
  }
}

const layouts = {
  colFormItem(h, element, list) {
    const attrs = useAttrs()
    const { onActiveItem } = attrs as any
    const { activeId, formConf } = this as any
    const { label, span, labelWidth, formId, renderKey, required } = element
    let className = activeId === formId ? 'draggable-item active-item' : 'draggable-item'
    if (formConf.unfocusedComponentborder) className += ' unfocus-bordered'
    return (
      <el-col
        span={span}
        onClick={event => {
          onActiveItem(element)
          event.stopPropagation()
        }}
        class={className}
      >
        <el-form-item label={label} label-width={labelWidth ? labelWidth : null} required={required}>
          <Render key={renderKey} config={element} v-model={element.defaultValue}></Render>
        </el-form-item>
        {compoents.itemBtns.call(this, element, list)}
      </el-col>
    )
  },
  rowFormItem(h, element, list) {
    const attrs = useAttrs()
    const { onActiveItem } = attrs as any
    const { activeId } = this as any
    const { span, gutter, componentName, formId } = element

    const getChildren = () => {
      return {
        item: ({ element: rowItemElement }) => {
          const layout = layouts[rowItemElement.layout]
          if (layout) {
            return layout.call(this, h, rowItemElement, element.children || [])
          }
          return <div>layout错误，请检查！</div>
        }
      }
    }
    const getRowStyle = element => {
      const { type, justify, align } = element
      const justifyResult = ['start', 'end'].includes(justify) ? 'flex-' + justify : justify
      return type === 'flex'
        ? {
            display: type,
            'flex-wrap': 'wrap',
            'justify-content': justifyResult,
            'align-items': align
          }
        : {}
    }
    return (
      <el-col span={span} class="draggable-item">
        <el-row
          gutter={gutter}
          class={activeId === formId ? 'draggable-row-warpper active-row-item' : 'draggable-row-warpper'}
          onClick={event => {
            onActiveItem(element)
            event.stopPropagation()
          }}
        >
          <span class="componentName">{componentName}</span>
          <Draggable list={element.children} itemKey="renderKey" animation={300} class="draggable-row" group="componentGroup" style={getRowStyle(element)}>
            {getChildren()}
          </Draggable>
          {compoents.itemBtns.call(this, element, list)}
        </el-row>
      </el-col>
    )
  }
}

export default defineComponent({
  props: {
    element: {
      type: Object,
      default: () => {}
    },
    resultList: {
      type: Array,
      default: () => []
    },
    formConf: {
      type: Object,
      default: () => {}
    },
    activeId: {
      type: String,
      default: ''
    }
  },
  render() {
    const layout = layouts[this.element.layout]

    if (layout) {
      return layout.call(this, h, this.element, this.resultList)
    }
    return <div>layout错误，请检查！</div>
  }
})
</script>

<style scoped lang="scss">
.draggable-item {
  position: relative;
  cursor: move;
  border-radius: 4px;
  margin-top: 22px;
  &:hover {
    & > .el-form-item {
      background-color: #f6f7ff;
    }
    & > .draggable-row-warpper > .item-btn-container {
      display: block;
    }
    & > .item-btn-container {
      display: block;
    }
  }
  .el-form-item {
    padding: 10px;
    margin-bottom: 0;
    border-radius: 4px;
    :deep(.el-form-item__label) {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      -o-text-overflow: ellipsis;
    }
  }
}
.unfocus-bordered {
  > .el-form-item {
    border: 1px dashed #ccc;
  }
}
.draggable-row-warpper {
  border: 1px dashed #ccc;
  border-radius: 3px;
  position: relative;
  padding: 2px;
  &:hover {
    cursor: move;
  }
  .componentName {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    font-size: 12px;
    color: #bbb;
    display: inline-block;
    padding: 0 6px;
  }
  .draggable-row {
    min-height: 80px;
    width: 100%;
    background-color: #ffffff;
    .el-form-item {
      margin-bottom: 0;
    }
  }
}
.item-btn-container {
  display: none;
  position: absolute;
  top: -13px;
  right: 0;
  width: fit-content;
  margin-right: 10px;
  .el-icon {
    padding: 3px;
    font-size: 15px !important;
    border-radius: 50px;
    margin-right: 10px;
    cursor: pointer;
    width: auto;
    height: auto;
  }
  .copy-btn {
    border: 1px solid #81b1fa;
    color: #81b1fa;
    &:hover {
      background-color: #438dfd;
      color: #ffffff;
    }
  }
  .delete-btn {
    border: 1px solid #fd3a3a;
    color: #fd3a3a;
    &:hover {
      background-color: #ff0e0e;
      color: #ffffff;
    }
  }
}
.active-item {
  .el-form-item {
    background-color: #f6f7ff;
  }
}
.active-row-item {
  border-color: #409eff;
  & > .componentName {
    color: #409eff;
  }
}
.active-item,
.active-row-item {
  & > .item-btn-container {
    display: block;
  }
}
</style>
