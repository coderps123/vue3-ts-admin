import { defineComponent, useAttrs } from 'vue'
import { ElMenu, ElSubMenu, ElMenuItem, ElIcon } from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { isEmpty } from '@/common/utils'

export default defineComponent({
  props: {
    data: {
      type: Array,
      default: () => []
    }
  },
  setup(props, { emit }) {
    const attrs = useAttrs()
    const generateElement = (data: any[]) => {
      return data
        .filter((item: any) => item.visible)
        .map(item => {
          const { children = [], path = '', title = '', icon = '' } = item
          const i: any = {}
          i.icon = !isEmpty(icon) ? (ElementPlusIconsVue as any)[!isEmpty(icon) ? icon : 'Menu'] : (ElementPlusIconsVue as any)['Menu']
          const slots = {
            title: () => {
              return (
                <>
                  <ElIcon>
                    <i.icon />
                  </ElIcon>
                  <span>{title}</span>
                </>
              )
            }
          }
          if (children && children.length) {
            return (
              <ElSubMenu index={path} v-slots={slots}>
                {generateElement(children)}
              </ElSubMenu>
            )
          } else {
            const menuItemNode = (
              <ElMenuItem index={path} onClick={event => emit('onMenuItemClick', event, item)}>
                <ElIcon>
                  <i.icon />
                </ElIcon>
                <span>{title}</span>
              </ElMenuItem>
            )
            return menuItemNode
          }
        })
    }
    return {
      generateElement,
      attrs
    }
  },
  render({ data, generateElement, attrs }: any) {
    return <ElMenu {...attrs}>{generateElement(data)}</ElMenu>
  }
})
