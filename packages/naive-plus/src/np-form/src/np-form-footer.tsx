import { defineComponent, inject, onUnmounted, type StyleValue } from 'vue'
import { NFormItemGi } from 'naive-ui'
import { useCreate } from '../../_hooks/create'
import { useLocale } from '../../_hooks/config'
import { npFormFooterProps } from './props'
import type { FormFeedbackStatus, FormInjection } from './interface'
import { getGridItemProps } from './grid'
import {
  createDefaultFormInjection,
  createFeedback,
  createFormCtx,
} from './default-injection'
import NpButton from '../../np-button'
import { isFunction } from '../../utils'

const { name } = useCreate('np-form-footer')
/** 底部类名与 `np-form` 的 bemClass 保持一致 */
const { bemClass: formBemClass } = useCreate('np-form')

/** 底部组件实例，供 np-form 控制底部反馈 */
export interface FormFooterInst {
  setFeedback: (feedback?: string, status?: FormFeedbackStatus) => void
}

const NpFormFooter = defineComponent({
  name,
  props: npFormFooterProps,
  setup(props, { expose }) {
    const formInj = inject<FormInjection>(
      props.injectKey as any,
      createDefaultFormInjection()
    )
    const locale = useLocale()

    /** 底部自身的校验反馈 */
    const { feedback, validationStatus, setFeedback } = createFeedback()

    /** 底部上下文，`setFeedback` 作用于底部自身的 n-form-item */
    const ctx = createFormCtx(formInj, setFeedback)

    expose({ setFeedback })

    /** 响应表单的清除反馈事件，提交 / 重置 / 外部数据变化时触发 */
    const onClearFeedback = () => setFeedback()
    formInj.event.on('clear-feedback', onClearFeedback)
    onUnmounted(() => {
      formInj.event.off('clear-feedback', onClearFeedback)
    })

    return () => {
      const option = formInj.props.option
      if (option.footer === false) {
        return undefined
      }

      const {
        prefixRender,
        suffixRender,
        submitBtn = {},
        resetBtn = {},
        style = {},
        align = 'left',
        formItemProps,
      } = option.footer || {}

      /** 按钮文案：footer 自身配置 > 语言包 */
      const footerText = locale.value.Form.footer

      const isAlignRight = align === 'right'

      const defaultStyle: StyleValue = {
        width: '100%',
        display: 'flex',
        flexDirection: isAlignRight ? 'row-reverse' : 'row',
        justifyContent: isAlignRight ? 'end' : 'start',
        alignItems: 'center',
        gap: '16px',
        ...style,
      }

      /** 右对齐时校验反馈信息同步靠右 */
      const feedbackStyle = isAlignRight
        ? {
            textAlign: 'end' as const,
            ...(typeof formItemProps?.feedbackStyle === 'object'
              ? formItemProps.feedbackStyle
              : undefined),
          }
        : formItemProps?.feedbackStyle

      return (
        <NFormItemGi
          label=" "
          show-label={option.props?.labelPlacement === 'left'}
          {...formItemProps}
          {...getGridItemProps(option, formItemProps)}
          feedbackStyle={feedbackStyle}
          feedback={feedback.value}
          validationStatus={validationStatus.value}
        >
          <div class={`${formBemClass.value}__footer`} style={defaultStyle}>
            {isFunction(prefixRender)
              ? prefixRender(formInj.data.value, ctx)
              : undefined}
            {submitBtn ? (
              <NpButton
                type="primary"
                click={formInj.submit}
                loadingDelay={250}
                size={submitBtn.size}
                props={submitBtn.props}
              >
                {submitBtn.text || footerText.submitBtnText}
              </NpButton>
            ) : undefined}
            {resetBtn ? (
              <NpButton
                size={resetBtn.size}
                props={resetBtn.props}
                click={formInj.reset}
              >
                {resetBtn.text || footerText.resetBtnText}
              </NpButton>
            ) : undefined}
            {isFunction(suffixRender)
              ? suffixRender(formInj.data.value, ctx)
              : undefined}
          </div>
        </NFormItemGi>
      )
    }
  },
})

// 标记为 naive-ui 栅格项，使 n-grid 能识别该组件为栅格子项（naive-ui 内部约定）
;(NpFormFooter as any).__GRID_ITEM__ = true

export default NpFormFooter
