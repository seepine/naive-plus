import {
  computed,
  defineComponent,
  getCurrentInstance,
  provide,
  reactive,
  ref,
  watch,
} from 'vue'
import { useCreate } from '../../_hooks/create'
import { useConfigOptions } from '../../_hooks/config'
import { npFormProps } from './props'
import {
  NForm,
  NGi,
  NGrid,
  NSpin,
  type ButtonProps,
  type FormInst,
} from 'naive-ui'
import NpFormItem from './np-form-item'
import NpFormFooter, { type FormFooterInst } from './np-form-footer'
import { createFormCtx } from './default-injection'
import type {
  FormColumn,
  FormEventMap,
  FormFeedbackStatus,
  FormFieldKey,
  FormInjection,
  FormOption,
  FormValidateResult,
  NpFormColumnConfigProps,
  NpFormFooterConfigProps,
} from './interface'
import { getGridItemProps } from './grid'
import { cloneDeep, isEqual, omit, throttle } from 'lodash-es'
import type { AnyObject } from '../../types'
import { runAsync } from '../../utils'
import EventBus from '../../utils/event-bus'

const { name, bemClass } = useCreate('np-form')

/**
 * 提取提交异常的错误信息，用于展示在底部表单项的校验反馈中
 * @param e 提交异常
 * @returns 错误信息，返回 undefined 表示不展示
 */
const getSubmitErrorMessage = (e: unknown): string | undefined => {
  if (e === undefined || e === null || e === false) {
    return undefined
  }
  const message =
    typeof e === 'string'
      ? e
      : (e as AnyObject)?.message ?? (e as AnyObject)?.msg
  return message ? String(message) : undefined
}

/**
 * 合并全局默认配置与表单项自身的配置，表单项自身的配置优先级更高
 * @param column 表单项
 * @param columnConfig np-config-provider 中的表单项默认配置
 * @returns 合并后的表单项
 */
const mergeFormColumn = (
  column: FormColumn,
  columnConfig?: NpFormColumnConfigProps
): FormColumn => {
  if (!columnConfig) {
    return column
  }
  return {
    ...column,
    // `defaultValue` 属于状态类字段，不支持全局配置，避免所有表单项被写入同一默认值
    props: {
      ...omit(columnConfig.props ?? {}, ['defaultValue']),
      ...column.props,
    },
    formItemProps: { ...columnConfig.formItemProps, ...column.formItemProps },
  } as FormColumn
}

type FooterButtonOptions = {
  text?: string
  size?: ButtonProps['size']
  props?: Omit<ButtonProps, 'size' | 'onClick'>
}

/**
 * 合并底部按钮配置，底部自身传 `false` 表示不显示该按钮
 * @param base 全局默认配置
 * @param override 底部自身的配置
 * @returns 合并后的按钮配置
 */
const mergeFooterButton = <T extends FooterButtonOptions>(
  base: false | T | undefined,
  override: false | T | undefined
): false | T | undefined => {
  if (override === false) {
    return false
  }
  if (override === undefined) {
    return base
  }
  if (base === false || base === undefined) {
    return override
  }
  return { ...base, ...override, props: { ...base.props, ...override.props } }
}

/**
 * 合并全局默认配置与底部自身的配置，底部自身的配置优先级更高
 * @param footer 底部配置，`false` 表示隐藏整个底部
 * @param footerConfig np-config-provider 中的底部默认配置
 * @returns 合并后的底部配置
 */
const mergeFormFooter = (
  footer: FormOption['footer'],
  footerConfig?: NpFormFooterConfigProps
): FormOption['footer'] => {
  if (footer === false || !footerConfig) {
    return footer
  }
  return {
    ...footerConfig,
    ...footer,
    formItemProps: { ...footerConfig.formItemProps, ...footer?.formItemProps },
    style: { ...footerConfig.style, ...footer?.style },
    submitBtn: mergeFooterButton(footerConfig.submitBtn, footer?.submitBtn),
    resetBtn: mergeFooterButton(footerConfig.resetBtn, footer?.resetBtn),
  }
}

export default defineComponent({
  name,
  inheritAttrs: false,
  props: npFormProps,
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const injectKey = Symbol('np-form-inject-key')
    /** np-config-provider 中的 Form 默认配置 */
    const config = useConfigOptions('Form')
    /**
     * 合并全局默认配置后的表单配置，`option` 中的同名配置优先级更高
     */
    const mergedOption = computed<FormOption>(() => {
      const option = props.option
      const formConfig = config.value
      return {
        ...option,
        enterSubmitMode: option.enterSubmitMode ?? formConfig?.enterSubmitMode,
        grid: { ...formConfig?.grid, ...option.grid },
        props: { ...formConfig?.props, ...option.props },
        footer: mergeFormFooter(option.footer, formConfig?.footer),
        columns: (option.columns || []).map(column =>
          mergeFormColumn(column, formConfig?.column)
        ),
      }
    })
    const data = ref<AnyObject>({})
    const backData = ref<AnyObject>({})
    const event = new EventBus<FormEventMap>()
    const vm = getCurrentInstance()
    const formRef = ref<FormInst>()
    const footerRef = ref<FormFooterInst>()

    /**
     * 校验整个表单
     * @returns 校验通过时 `success` 为 `true`，否则返回 `errors`；表单未挂载时返回失败
     */
    const validate = async (): Promise<FormValidateResult> => {
      if (!formRef.value) {
        return { success: false, errors: [] }
      }
      try {
        await formRef.value.validate()
        return { success: true }
      } catch (e) {
        return { success: false, errors: Array.isArray(e) ? e : [] }
      }
    }

    /**
     * 校验指定字段，支持 `__` 前缀匹配规则 key
     * @returns 校验通过时 `success` 为 `true`，否则返回 `errors`；表单未挂载时返回失败
     */
    const validateFields = async (
      fields: FormFieldKey | FormFieldKey[]
    ): Promise<FormValidateResult> => {
      if (!formRef.value) {
        return { success: false, errors: [] }
      }
      const fieldsArr = (Array.isArray(fields) ? fields : [fields]).map(String)
      try {
        await formRef.value.validate(undefined, rule => {
          if (!rule.key) {
            return false
          }
          // 直接等于
          if (fieldsArr.includes(rule.key)) {
            return true
          }
          // 包含前缀
          const findIdx = fieldsArr.findIndex(
            field => rule.key?.startsWith(`${field}__`)
          )
          return findIdx >= 0
        })
        return { success: true }
      } catch (e) {
        return { success: false, errors: Array.isArray(e) ? e : [] }
      }
    }

    /** 清除整个表单的校验状态与反馈 */
    const restoreValidation = () => formRef.value?.restoreValidation()

    const formExpose = (v: any) => {
      if (!v || formRef.value !== undefined) {
        return
      }
      formRef.value = v
      if (vm) {
        // @ts-ignore
        vm.exposed = Object.assign(
          v,
          // 额外暴露的方法
          {
            submit,
            reset,
            validateFields,
          }
        )
      }
    }

    const loading = ref(false)
    const submitErrorFeedbackEnabled = computed(
      () =>
        mergedOption.value.footer !== false &&
        mergedOption.value.footer?.submitErrorFeedback !== false
    )

    watch(
      data,
      throttle(() => {
        emit('update:modelValue', data.value)
        event.emit('data-change', data.value)
      }, 100),
      { deep: true }
    )

    const initDefaultValue = (val: AnyObject = {}) => {
      backData.value = cloneDeep(val)
      mergedOption.value.columns?.forEach(column => {
        const key = column.key || '_unknown'
        if (
          column.defaultValue !== undefined &&
          backData.value[key] === undefined
        ) {
          backData.value[key] = column.defaultValue
        } else if (
          column.props?.defaultValue !== undefined &&
          backData.value[key] === undefined
        ) {
          backData.value[key] = column.props.defaultValue
        }
      })
      data.value = cloneDeep(backData.value)
    }

    initDefaultValue(props.modelValue)

    /**
     * 栅格配置
     * - 默认开启 `itemResponsive`，使 `span` / `offset` 的响应式写法开箱即用
     */
    const gridConfig = computed(() => ({
      itemResponsive: true,
      ...mergedOption.value.grid,
    }))

    watch(
      () => props.modelValue,
      throttle(val => {
        if (!isEqual(data.value, val)) {
          initDefaultValue(val)
          // 外部数据变化时清除校验反馈
          clearFeedback()
        }
      }, 100),
      { deep: true, immediate: false }
    )

    /**
     * 提交表单
     * @returns 校验通过且 `onSubmit` 未抛错时 `success` 为 `true`
     */
    const submit = async (): Promise<FormValidateResult> => {
      if (loading.value) {
        // 提交进行中，忽略重复提交
        return { success: false, errors: [] }
      }
      loading.value = true
      clearFeedback()
      const result = await validate()
      if (!result.success) {
        loading.value = false
        return result
      }
      try {
        await runAsync(props.option.onSubmit, data.value, actionCtx)
        return { success: true }
      } catch (e) {
        // 提交异常时，将错误信息展示在底部按钮所在表单项上
        if (submitErrorFeedbackEnabled.value) {
          const message = getSubmitErrorMessage(e)
          if (message !== undefined) {
            setFooterFeedback(message, 'error')
          }
        }
        return { success: false, errors: [] }
      } finally {
        loading.value = false
      }
    }

    const reset = async () => {
      clearFeedback()
      restoreValidation()
      data.value = cloneDeep(backData.value)
      await runAsync(props.option.onReset, data.value, actionCtx)
    }

    /**
     * 设置表单数据，完全覆盖
     * - 原地覆盖属性而非替换对象引用，保证 `<NForm model>` 引用稳定
     * - 避免 naive-ui 在 `onUpdateValue` 后同步校验时读到旧 model
     */
    const setData = (newData: AnyObject) => {
      const target = data.value
      Object.keys(target).forEach(key => {
        if (!(key in newData)) {
          delete target[key]
        }
      })
      Object.assign(target, newData)
    }

    /** 设置指定字段的校验反馈 */
    const setFeedbackFields = (
      fields: FormFieldKey | FormFieldKey[],
      feedback?: string,
      status: FormFeedbackStatus = 'error'
    ) => {
      event.emit('set-feedback', {
        fields: (Array.isArray(fields) ? fields : [fields]).map(String),
        feedback,
        status,
      })
    }

    /** 设置底部（footer）的校验反馈，footer 未渲染时忽略 */
    const setFooterFeedback = (
      feedback?: string,
      status: FormFeedbackStatus = 'error'
    ) => {
      footerRef.value?.setFeedback(feedback, status)
    }

    /** 清除所有校验反馈（底部与各表单项） */
    const clearFeedback = () => event.emit('clear-feedback')

    const injection: FormInjection = {
      data,
      // 注入合并后的配置，使 np-form-item 能读取到全局默认值（如 enterSubmitMode / grid）
      props: reactive({ option: mergedOption }),
      injectKey,
      event,
      submit,
      reset,
      setData,
      validate,
      validateFields,
      restoreValidation,
      setFeedbackFields,
    }
    provide<FormInjection>(injectKey, injection)

    /**
     * 表单上下文，供 render 列使用
     * - render 列没有自身的 n-form-item，因此 setFeedback 为空实现
     */
    const formCtx = createFormCtx(injection)

    /** 表单上下文，供 onSubmit / onReset 使用，setFeedback 作用于底部 */
    const actionCtx = createFormCtx(injection, setFooterFeedback)

    /**
     * 最后一个实际渲染的表单项索引（跳过 render 列与 display 为 false 的列）
     * 用于 enterSubmitMode === 'last' 时判断回车是否提交
     */
    const lastItemIdx = computed(() => {
      const columns = mergedOption.value.columns || []
      for (let i = columns.length - 1; i >= 0; i--) {
        const column = columns[i]
        if (typeof column.render !== 'function' && column.display !== false) {
          return i
        }
      }
      return -1
    })

    const footer = () => {
      if (mergedOption.value.footer === false) {
        return undefined
      }
      const { formItemProps } = mergedOption.value.footer || {}
      return (
        <NpFormFooter
          ref={footerRef}
          injectKey={injectKey}
          {...getGridItemProps(mergedOption.value, formItemProps)}
        />
      )
    }

    /** 渲染表单项列表 */
    const renderColumns = () =>
      (mergedOption.value.columns || []).map((column, columnIdx) => {
        const gridItemProps = getGridItemProps(
          mergedOption.value,
          column.formItemProps
        )
        if (typeof column.render === 'function') {
          // n-grid 仅渲染栅格子项，自定义渲染内容需包裹 n-gi
          return (
            <NGi {...gridItemProps}>{column.render(data.value, formCtx)}</NGi>
          )
        }
        return (
          <NpFormItem
            column={column}
            isLastColumn={columnIdx === lastItemIdx.value}
            injectKey={injectKey}
            {...gridItemProps}
          ></NpFormItem>
        )
      })

    return () => (
      <NSpin
        class="np-form__loading"
        show={loading.value}
        delay={250}
        stroke-width={0}
      >
        <NForm
          ref={formExpose}
          model={data.value}
          class={bemClass.value}
          {...mergedOption.value.props}
          onSubmit={(e: Event) => {
            e?.preventDefault()
            submit()
          }}
        >
          <NGrid {...gridConfig.value}>
            {renderColumns()}
            {footer()}
          </NGrid>
        </NForm>
      </NSpin>
    )
  },
})
