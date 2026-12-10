import { ref } from 'vue'
import EventBus from '../../utils/event-bus'
import type { AnyObject } from '../../types'
import type {
  FormCtx,
  FormEventMap,
  FormFeedbackStatus,
  FormInjection,
} from './interface'

/**
 * 创建默认的表单注入对象
 * - 用于 `np-form-item` / `np-form-footer` 脱离 `np-form` 单独使用时的兜底
 * - 每次调用返回独立实例，避免多个组件共享同一份 `data` 与事件总线
 */
export const createDefaultFormInjection = (): FormInjection => ({
  props: { option: { columns: [] } },
  data: ref({}),
  injectKey: Symbol('default-form-inject-key'),
  event: new EventBus<FormEventMap>(),
  // 兜底表单未渲染时，无 onSubmit 可执行，故 submit 始终失败
  submit: async () => ({ success: false, errors: [] }),
  reset: async () => {},
  setData: () => {},
  // 兜底表单未渲染时，无字段可校验，故校验视为失败
  validate: async () => ({ success: false, errors: [] }),
  validateFields: async () => ({ success: false, errors: [] }),
  restoreValidation: () => {},
  setFeedbackFields: () => {},
})

/**
 * 创建表单上下文
 * @param inj 表单注入对象
 * @param setFeedback 设置自身校验反馈，默认空实现
 * @param extra 额外的上下文字段
 */
export const createFormCtx = (
  inj: FormInjection,
  setFeedback: FormCtx['setFeedback'] = () => {},
  extra?: AnyObject
): FormCtx => ({
  get data() {
    return inj.data.value
  },
  setData: inj.setData,
  validate: inj.validate,
  submit: inj.submit,
  validateFields: inj.validateFields,
  restoreValidation: inj.restoreValidation,
  setFeedback,
  setFeedbackFields: inj.setFeedbackFields,
  ...extra,
})

/**
 * 创建校验反馈状态，`feedback` 为 `undefined` 时清除反馈
 */
export const createFeedback = () => {
  const feedback = ref<string>()
  const validationStatus = ref<FormFeedbackStatus>()
  const setFeedback = (
    newFeedback?: string,
    status: FormFeedbackStatus = 'error'
  ) => {
    feedback.value = newFeedback
    validationStatus.value = newFeedback === undefined ? undefined : status
  }
  return { feedback, validationStatus, setFeedback }
}
