import { defineComponent, h, resolveComponent } from 'vue'
import { deepClone } from '@/common/utils'
import { UploadFilled } from '@element-plus/icons-vue'

const componentChild = {
  'el-select': {
    options(conf) {
      const list: any[] = []
      conf.options.forEach(item => {
        list.push(<el-option label={item.label} value={item.value} disabled={item.disabled}></el-option>)
      })
      return {
        default: () => list
      }
    }
  },
  'el-radio-group': {
    options(conf) {
      const list: any[] = []
      conf.options.forEach(item => {
        if (conf.radioType === 'button') {
          list.push(
            <el-radio-button key={item.value} label={item.value} disabled={item.disabled} size={conf.size}>
              {item.label}
            </el-radio-button>
          )
        } else {
          list.push(
            <el-radio key={item.value} label={item.value} disabled={item.disabled} border={conf.border} size={conf.size}>
              {item.label}
            </el-radio>
          )
        }
      })
      return {
        default: () => list
      }
    }
  },
  'el-checkbox-group': {
    options(conf) {
      const list: any[] = []
      conf.options.forEach(item => {
        if (conf.checkboxType === 'button') {
          list.push(
            <el-checkbox-button key={item.value} label={item.value} disabled={item.disabled} size={conf.size}>
              {item.label}
            </el-checkbox-button>
          )
        } else {
          list.push(<el-checkbox label={item.value}>{item.label}</el-checkbox>)
        }
      })
      return {
        default: () => list
      }
    }
  },
  'el-button': {
    default(conf, key) {
      return {
        default: () => conf[key]
      }
    }
    // icon(conf, key) {
    //   return <el-icon>{resolveComponent(conf[key])}</el-icon>
    // }
  },
  'el-upload': {
    default(conf) {
      return {
        default: () =>
          conf['auto-upload'] ? (
            ''
          ) : (
            <el-button type="success" disabled={conf.disabled} style="margin: -7px 0 0 6px;">
              更新到服务器
            </el-button>
          )
      }
    },
    trigger(conf, key) {
      if (conf['list-type'] === 'picture-card') {
        return {
          trigger: () => (
            <el-icon>
              <UploadFilled />
            </el-icon>
          )
        }
      }
      return {
        trigger: () => (
          <el-button type="primary" disabled={conf.disabled}>
            <el-icon style="margin-right: 6px">
              <UploadFilled />
            </el-icon>
            {conf[key]}
          </el-button>
        )
      }
    },
    tip(conf) {
      return {
        tip: () => (
          <div class="el-upload__tip">
            只能上传不超过 {conf.fileSize}
            {conf.sizeUnit} 的{conf.accept}文件
          </div>
        )
      }
    }
  }
}

function getChildren(configClone) {
  const children: any = {}
  const childObjs = componentChild[configClone.tag]
  if (childObjs) {
    Object.keys(childObjs).forEach(key => {
      const childFunc = childObjs[key]
      if (configClone[key]) {
        Object.assign(children, childFunc(configClone, key))
      }
    })
  }
  return children
}

export default defineComponent({
  props: {
    config: {
      type: Object,
      default: () => {}
    }
  },
  render() {
    const dataObject = {
      style: {},
      class: {}
    }

    const { tag } = this.config
    const ElElementTag = resolveComponent(tag) // 重点

    const configClone = deepClone(this.config)

    // 自定义属性
    const customAttrs = ['vModel', 'label', 'tag', 'tagIcon', 'defaultValue', 'span', 'formId', 'layout', 'renderKey', 'labelWidth', 'required']
    Object.keys(configClone).forEach(key => {
      const val = configClone[key]
      if (customAttrs.includes(key)) return
      dataObject[key] = val
    })
    return h(ElElementTag, dataObject, getChildren(configClone))
  }
})
