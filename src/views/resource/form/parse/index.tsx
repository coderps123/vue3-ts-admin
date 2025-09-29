import { ref, defineComponent, getCurrentInstance } from 'vue'
import Render from '@/common/utils/generator/Render'
import { trigger } from '@/common/utils/generator/config'
import type { FormInstance } from 'element-plus'

function getFormBtns(context) {
  const { submitForm, resetForm, formRef } = context
  return (
    <el-col>
      <el-form-item>
        <el-button type="primary" onClick={() => submitForm(formRef)}>
          提交
        </el-button>
        <el-button onClick={() => resetForm(formRef)}>重置</el-button>
      </el-form-item>
    </el-col>
  )
}

const layout = {
  colFormItem(el, formConf, model) {
    const { renderKey, label, required, vModel, span } = el
    const labelWidth = el.labelWidth ? el.labelWidth : formConf.labelWidth
    return (
      <el-col span={span}>
        <el-form-item label={label} prop={vModel} label-width={labelWidth} required={required}>
          <Render key={renderKey} config={el} v-model={model[el.vModel]}></Render>
        </el-form-item>
      </el-col>
    )
  },
  rowFormItem(el, formConf, model) {
    const { type, justify, align, gutter } = el
    const children = el.children.map(el => renderFormItem(el, formConf, model))
    if (type === 'flex') {
      return (
        <el-col span={formConf.span}>
          <el-row gutter={gutter} type={type} justify={justify} align={align}>
            {children}
          </el-row>
        </el-col>
      )
    }
    return (
      <el-col span={formConf.span}>
        <el-row gutter={gutter}>{children}</el-row>
      </el-col>
    )
  }
}

function renderForm(context) {
  const { rules, model } = context
  const { formConf } = context.config
  const { disabled, labelPosition, labelWidth, size, gutter } = formConf
  const children = context.config.fields.map(el => renderFormItem(el, formConf, model))
  return (
    <el-form model={model} ref={el => (context.formRef = el)} rules={rules} disabled={disabled} label-position={labelPosition} label-width={labelWidth} size={size}>
      <el-row gutter={gutter}>
        {children}
        {formConf.formBtns && getFormBtns(context)}
      </el-row>
    </el-form>
  )
}

function renderFormItem(el, formConf, model) {
  if (layout[el.layout]) return layout[el.layout](el, formConf, model)
  throw new Error(`没有与${el.layout}匹配的layout`)
}

export default defineComponent({
  props: {
    config: {
      type: Object,
      default: () => {}
    }
  },
  setup(props) {
    const instance = getCurrentInstance() as any

    const model = ref<any>({})
    function markModel(el, model) {
      if (el.vModel === undefined) return
      model[el.vModel] = el.defaultValue
    }

    const rules = ref<any>({})
    function markRules(el, rules) {
      const list: any[] = []
      if (el.required) {
        const message: string = `${el.label}不能为空`
        list.push({ required: true, message, trigger: trigger[el.tag] })
      }
      if (Array.isArray(el.regList)) {
        el.regList.forEach(item => {
          const { pattern, message } = item
          pattern && list.push({ pattern, message, trigger: trigger[el.tag] })
        })
      }
      rules[el.vModel] = list
    }
    function markAttributes(el, model, rules) {
      markModel(el, model)
      markRules(el, rules)

      if (Array.isArray(el.children)) {
        el.children.forEach(item => {
          markAttributes(item, model, rules)
        })
      }
    }

    props.config.fields.forEach(el => {
      markAttributes(el, model.value, rules.value)
    })

    const formRef = ref<FormInstance>()
    async function submitForm(formEl: FormInstance | undefined) {
      if (!formEl) return
      await formEl.validate((valid, fields) => {
        if (valid) {
          instance.emit('submit', model.value)
        } else {
          console.log('error submit!', instance, fields)
        }
      })
    }
    function resetForm(formEl: FormInstance | undefined) {
      if (!formEl) return
      formEl.resetFields()
    }

    return {
      rules,
      model,
      formRef,
      submitForm,
      resetForm
    }
  },
  render(context) {
    return renderForm(context)
  }
})
