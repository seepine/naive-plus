import type { AnyObject, RunWithCtx } from '../../types'
import type { CSSProperties, Ref, VNode } from 'vue'
import type {
  AutoCompleteGroupOption,
  AutoCompleteOption,
  AutoCompleteProps,
  AutoCompleteSlots,
  ButtonProps,
  CascaderOption,
  CascaderProps,
  CascaderSlots,
  DatePickerProps,
  DatePickerSlots,
  DynamicTagsProps,
  DynamicTagsSlots,
  FormItemGiProps,
  FormItemRule,
  FormProps,
  GridProps,
  InputNumberProps,
  InputNumberSlots,
  InputProps,
  InputSlots,
  RateProps,
  SelectOption,
  SelectProps,
  SelectSlots,
  SliderProps,
  SliderSlots,
  SwitchProps,
  SwitchSlots,
  TimePickerProps,
  TimePickerSlots,
  TransferOption,
  TransferProps,
  TreeSelectOption,
  TreeSelectProps,
  TreeSelectSlots,
  UploadProps,
  FormInst as NFormInst,
  FormValidationError,
} from 'naive-ui'
import type { NpRadioProps, RadioOption, RadioValue } from '../../np-radio'
import type {
  CheckboxGroupValue,
  CheckboxOption,
  NpCheckboxProps,
} from '../../np-checkbox'
import type EventBus from '../../utils/event-bus'

export type Rule = Omit<FormItemRule, 'validator' | 'asyncValidator'> & {
  validator?: (
    value: any,
    rule: Omit<Rule, 'validator'> & { field: string },
    callback: (error?: string | Error) => void
  ) => boolean | Error | Error[] | Promise<void> | undefined
}

export interface FormColumnBase<FormData extends AnyObject = AnyObject> {
  /**
   * 标签值
   */
  label?:
    | RunWithCtx<FormData, FormCtx<FormData>, string>
    | ((data: FormData, ctx: FormCtx<FormData>) => VNode)
  /**
   * 属性值
   */
  key?: string
  /**
   * 完全自定义渲染
   * @param data 当前表单数据
   * @param ctx 表单上下文，可主动操作表单
   * @returns 视图
   */
  render?: (data: FormData, ctx: FormCtx<FormData>) => VNode
  /**
   * 表单字段校验规则。TS 类型：Array<Rule>
   */
  rule?: RunWithCtx<FormData, FormCtx<FormData>, Rule | Array<Rule>>
  /**
   * 表单项属性，可通过 `span` / `offset` 控制栅格布局
   */
  formItemProps?: FormGridItemProps
  /**
   * 是否显示
   * @defaultValue true
   */
  display?: RunWithCtx<FormData, FormCtx<FormData>, boolean>
}

/**
 * 表单项属性
 * - 兼容 `n-form-item` 属性，额外支持 `span` / `offset`
 * - 响应式写法为 `'默认值 断点:值 ...'`，默认值不要写 `0`，否则 `n-grid` 会跳过该表单项
 * - `offset` 需与 `span` 搭配使用：未指定 `span` 时默认占满整行，此时再设置 `offset` 会导致整行右移溢出容器
 * @example
 * ```ts
 * // 支持数字
 * { span: 24 }
 * // 支持 px 响应式
 * { span: "24 400:12 600:8 800:6" }
 * // 支持命名断点响应式，需配合 option.grid.responsive: 'screen'
 * { span: "24 s:12 m:8" }
 * ```
 */
export type FormGridItemProps = Omit<
  FormItemGiProps,
  | 'label'
  | 'rule'
  | 'path'
  | 'rulePath'
  | 'privateSpan'
  | 'privateOffset'
  | 'privateColStart'
  | 'privateShow'
>

type OmitValue =
  | 'defaultValue'
  | 'modelValue'
  | 'value'
  | 'onUpdate:value'
  | 'onUpdateValue'

export type FormColumnComponent<FormData extends AnyObject = AnyObject> =
  | {
      type?: 'input' | 'text'
      props?: Omit<InputProps, OmitValue | 'type'>
      slots?: InputSlots
      defaultValue?: string
      onChange?: (value: string, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'textarea'
      props?: Omit<InputProps, OmitValue | 'type'>
      slots?: InputSlots
      defaultValue?: string
      onChange?: (value: string, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'password'
      props?: Omit<InputProps, OmitValue | 'type'>
      slots?: InputSlots
      defaultValue?: string
      onChange?: (value: string, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'number'
      props?: Omit<InputNumberProps, OmitValue>
      slots?: InputNumberSlots
      defaultValue?: number
      onChange?: (value: number, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'radio'
      props?: Omit<NpRadioProps, OmitValue>
      defaultValue?: RadioValue
      options: RunWithCtx<FormData, FormCtx<FormData>, Array<RadioOption | any>>
      onChange?: (value: RadioValue, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'checkbox'
      props?: Omit<NpCheckboxProps, OmitValue>
      defaultValue?: CheckboxGroupValue
      options: RunWithCtx<
        FormData,
        FormCtx<FormData>,
        Array<CheckboxOption | any>
      >
      onChange?: (value: CheckboxGroupValue, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'autoComplete'
      props?: Omit<AutoCompleteProps, OmitValue>
      slots?: AutoCompleteSlots
      defaultValue?: string
      options: RunWithCtx<
        FormData,
        FormCtx<FormData>,
        Array<AutoCompleteOption | AutoCompleteGroupOption | string>
      >
      onChange?: (value: string, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'cascader'
      props?: Omit<CascaderProps, OmitValue>
      slots?: CascaderSlots
      defaultValue?: string | number | Array<string> | Array<number>
      options: RunWithCtx<FormData, FormCtx<FormData>, Array<CascaderOption>>
      onChange?: (
        value: string | number | Array<string> | Array<number>,
        ctx: FormCtx<FormData>
      ) => void
    }
  | {
      type: 'tag'
      props?: Omit<DynamicTagsProps, OmitValue>
      slots?: DynamicTagsSlots
      defaultValue?: string[]
      onChange?: (value: string[], ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'date'
      props?: Omit<DatePickerProps, OmitValue>
      slots?: DatePickerSlots
      defaultValue?: string | [string, string]
      onChange?: (
        value: string | [string, string],
        ctx: FormCtx<FormData>
      ) => void
    }
  | {
      type: 'rate'
      props?: Omit<RateProps, OmitValue>
      defaultValue?: number
      onChange?: (value: number, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'select'
      props?: Omit<SelectProps, OmitValue>
      slots?: SelectSlots
      defaultValue?: Array<string | number> | string | number
      options: RunWithCtx<
        FormData,
        FormCtx<FormData>,
        Array<SelectOption | any>
      >
      onChange?: (
        value: Array<string | number> | string | number,
        ctx: FormCtx<FormData> & {
          option: SelectOption | SelectOption[]
        }
      ) => void
    }
  | {
      type: 'slider'
      props?: Omit<SliderProps, OmitValue>
      slots?: SliderSlots
      defaultValue?: number | number[]
      onChange?: (value: number | number[], ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'switch'
      props?: Omit<SwitchProps, OmitValue>
      slots?: SwitchSlots
      defaultValue?: string | number | boolean
      onChange?: (
        value: string | number | boolean,
        ctx: FormCtx<FormData>
      ) => void
    }
  | {
      type: 'time'
      props?: Omit<TimePickerProps, OmitValue>
      slots?: TimePickerSlots
      defaultValue?: string
      onChange?: (value: string, ctx: FormCtx<FormData>) => void
    }
  // | {
  //     type: 'selectInput'
  //     props?: Omit<TdSelectInputProps, OmitValue>
  //     /**
  //      * 默认值
  //      */
  //     defaultValue?: SelectInputValue
  //   }
  | {
      type: 'transfer'
      props?: Omit<TransferProps, OmitValue>
      defaultValue?: Array<string | number>
      options: RunWithCtx<
        FormData,
        FormCtx<FormData>,
        Array<TransferOption | string | number>
      >
      onChange?: (value: Array<string | number>, ctx: FormCtx<FormData>) => void
    }
  | {
      type: 'tree'
      props?: Omit<TreeSelectProps, OmitValue>
      slots?: TreeSelectSlots
      defaultValue?: string | number | Array<string | number>
      options: RunWithCtx<FormData, FormCtx<FormData>, Array<TreeSelectOption>>
      onChange?: (
        value: string | number | Array<string | number>,
        ctx: FormCtx<FormData> & {
          option: TreeSelectOption &
            null &
            TreeSelectOption[] &
            Array<TreeSelectOption | null>
          meta:
            | {
                node: TreeSelectOption
                action: 'select' | 'unselect'
              }
            | {
                node: TreeSelectOption | null
                action: 'delete'
              }
            | {
                node: null
                action: 'clear'
              }
        }
      ) => void
    }
  | {
      type: 'upload'
      props?: Omit<
        UploadProps,
        | 'fileList'
        | 'defaultFileList'
        | 'onUpdate:fileList'
        | 'onUpdateFileList'
      >
      slots?: {
        default?: () => VNode
      }
      urlOnly?: boolean
      defaultValue?: string[]
      onChange?: (value: string[], ctx: FormCtx<FormData>) => void
    }
  | {
      type: (form: FormData, ctx: FormCtx<FormData>) => VNode
      props?: any
      defaultValue?: any
      onChange?: (value: any, ctx: FormCtx<FormData>) => void
    }

export type FormColumn<FormData extends AnyObject = AnyObject> =
  FormColumnBase<FormData> & FormColumnComponent<FormData>

/** 校验反馈状态 */
export type FormFeedbackStatus = 'error' | 'success' | 'warning'

/** 校验 / 提交结果 */
export type FormValidateResult =
  | { success: true }
  | { success: false; errors: FormValidationError[] }

/**
 * 表单字段 key
 * - 取 `FormData` 的字符串字段名
 * - `FormData` 为默认的 `AnyObject` 时等价于 `string`
 */
export type FormFieldKey<FormData extends AnyObject = AnyObject> = Extract<
  keyof FormData,
  string
>

/**
 * 表单上下文，供表单项、底部等渲染函数主动操作表单
 */
export interface FormCtx<FormData extends AnyObject = AnyObject> {
  /** 当前表单数据（只读，修改请使用 `setData`） */
  readonly data: FormData
  /** 设置表单数据，完全覆盖 */
  setData: (newData: FormData) => void
  /**
   * 校验整个表单
   * - 校验未通过时 `success` 为 `false`，并返回 `errors`
   * - 不会 reject
   */
  validate: () => Promise<FormValidateResult>
  /**
   * 主动提交表单，会先校验再执行 `onSubmit`
   * - 校验未通过或 `onSubmit` 抛错时 `success` 为 `false`
   * - 不会 reject
   */
  submit: () => Promise<FormValidateResult>
  /** 校验指定字段，校验未通过时返回 `errors` */
  validateFields: (
    fields: FormFieldKey<FormData> | FormFieldKey<FormData>[]
  ) => Promise<FormValidateResult>
  /** 清除整个表单的校验状态与反馈 */
  restoreValidation: () => void
  /**
   * 设置自身 `n-form-item` 的校验反馈
   * - 例如 field 封装为 `np-form-item`，footer 封装为 `np-form-footer`
   * - `feedback` 为 `undefined` 时清除反馈
   */
  setFeedback: (feedback?: string, status?: FormFeedbackStatus) => void
  /** 设置指定字段的校验反馈，用于跨 item 设置，`feedback` 为 `undefined` 时清除反馈 */
  setFeedbackFields: (
    fields: FormFieldKey<FormData> | FormFieldKey<FormData>[],
    feedback?: string,
    status?: FormFeedbackStatus
  ) => void
}

/**
 * 底部配置
 */
export interface FormFooterProps<FormData extends AnyObject = AnyObject> {
  formItemProps?: FormGridItemProps
  style?: CSSProperties
  /**
   * 前缀内容渲染
   * @param data 当前表单数据
   * @param ctx 表单上下文，可主动操作表单
   */
  prefixRender?: (data: FormData, ctx: FormCtx<FormData>) => VNode
  /**
   * 后缀内容渲染
   * @param data 当前表单数据
   * @param ctx 表单上下文，可主动操作表单
   */
  suffixRender?: (data: FormData, ctx: FormCtx<FormData>) => VNode
  /**
   * 底部内容对齐方式
   * - `'left'`: 靠左对齐
   * - `'right'`: 靠右对齐，校验反馈信息同步靠右
   * @defaultValue left
   */
  align?: 'left' | 'right'
  /**
   * 提交（onSubmit）异常时，是否将错误信息展示在底部表单项的校验反馈中
   * @defaultValue true
   */
  submitErrorFeedback?: boolean
  submitBtn?:
    | false
    | {
        text?: string
        /**
         * 按钮尺寸
         * @defaultValue medium
         */
        size?: ButtonProps['size']
        props?: Omit<ButtonProps, 'type' | 'size' | 'onClick'>
      }
  resetBtn?:
    | false
    | {
        text?: string
        /**
         * 按钮尺寸
         * @defaultValue medium
         */
        size?: ButtonProps['size']
        props?: Omit<ButtonProps, 'size' | 'onClick'>
      }
}

export interface FormOption<FormData extends AnyObject = AnyObject> {
  onSubmit?: RunWithCtx<FormData, FormCtx<FormData>, void>
  onReset?: RunWithCtx<FormData, FormCtx<FormData>, void>
  /**
   * 回车提交表单
   * - `'last'`: 仅在最后一个表单项回车时提交
   * - `'all'`: 任意表单项回车都提交
   * - `false`: 禁用回车提交
   * @defaultValue false
   */
  enterSubmitMode?: 'last' | 'all' | false
  /**
   * 栅格布局配置，直接透传给 `n-grid`
   * - 表单项始终使用 `n-form-item-gi` 渲染，未指定 `span` 时占满整行
   * - `itemResponsive` 默认开启；传 `false` 仅在 `cols` / `xGap` / `yGap` 均为固定数值时才会真正关闭
   * @example
   * ```ts
   * grid: {
   *   cols: 24,           // 默认24，支持响应式如 cols="2 400:4 600:6"
   *   responsive: 'self', // 默认基于自身宽度进行响应式布局，可选 screen
   *   itemResponsive: true, // 默认开启，支持响应式 span / offset
   *   xGap: 0,            // 横向间隔槽
   *   yGap: 0             // 纵向间隔槽
   * }
   * ```
   */
  grid?: Partial<GridProps>
  columns: FormColumn<FormData>[]
  props?: Omit<FormProps, 'model' | 'rules' | 'onSubmit'>
  footer?: false | FormFooterProps<FormData>
}

export interface FormInst extends NFormInst {
  /**
   * 主动提交表单
   * @returns 校验通过且 `onSubmit` 未抛错时 `success` 为 `true`
   */
  submit: () => Promise<FormValidateResult>
  reset: () => Promise<void>
  validateFields: (
    fields: FormFieldKey | FormFieldKey[]
  ) => Promise<FormValidateResult>
}

/** 设置字段校验反馈的事件数据 */
export interface FormFeedbackPayload {
  /** 目标字段，对应表单项的 `key` */
  fields: string[]
  feedback?: string
  status?: FormFeedbackStatus
}

/** `np-form` 内部事件 */
export interface FormEventMap {
  /** 表单数据变化 */
  'data-change': AnyObject
  /** 设置指定字段的校验反馈 */
  'set-feedback': FormFeedbackPayload
  /** 清除所有校验反馈 */
  'clear-feedback': void
}

export interface FormInjection<FormData extends AnyObject = AnyObject> {
  props: {
    option: FormOption<FormData>
  }
  data: Ref<FormData>
  readonly event: EventBus<FormEventMap>
  readonly injectKey: symbol
  readonly submit: () => Promise<FormValidateResult>
  readonly reset: () => Promise<void>
  /** 设置表单数据，完全覆盖 */
  readonly setData: (newData: FormData) => void
  readonly validate: () => Promise<FormValidateResult>
  readonly validateFields: (
    fields: FormFieldKey<FormData> | FormFieldKey<FormData>[]
  ) => Promise<FormValidateResult>
  readonly restoreValidation: () => void
  readonly setFeedbackFields: (
    fields: FormFieldKey<FormData> | FormFieldKey<FormData>[],
    feedback?: string,
    status?: FormFeedbackStatus
  ) => void
}

/**
 * 表单项工具注入接口
 * @example
 * ```ts
 * const formItemTool = inject<FormItemToolInjection>('np-form-item-tool', {
 *   setFeedback: () => {},
 * })
 * formItemTool.setFeedback('错误信息', 'error')
 *
 * formItemTool.setFeedback() // 清除反馈信息
 * ```
 */
export interface FormItemToolInjection {
  /**
   * 更新反馈信息
   * @param feedback 反馈信息，当 undefined 时表示不显示反馈信息
   * @param status 反馈状态，默认值为 'error'
   * @returns void
   */
  setFeedback: (feedback?: string, status?: FormFeedbackStatus) => void
}

export interface NpFormColumnConfigProps {
  /** 所有表单项默认的控件属性，需按 `type` 选择合法属性 */
  props?: AnyObject
  /** 所有表单项默认的表单项属性（`labelWidth` / `labelPlacement` / `span` 等） */
  formItemProps?: FormGridItemProps
}

/**
 * `NpForm` 底部的全局默认配置
 *
 * `prefixRender` / `suffixRender` 属于内容渲染，不支持全局配置；
 * 需要隐藏整个底部时请在使用处传 `footer: false`。
 */
export type NpFormFooterConfigProps = Omit<
  FormFooterProps,
  'prefixRender' | 'suffixRender'
>

/**
 * `NpForm` 全局默认配置
 *
 * 只挑出适合全局统一的字段；`columns` / `onSubmit` / `onReset` 等由使用场景决定，
 * `footer: false`（隐藏整个底部）同理不开放。
 */
export interface NpFormConfigProps {
  /** 回车提交模式 */
  enterSubmitMode?: FormOption['enterSubmitMode']
  /** 栅格布局配置 */
  grid?: FormOption['grid']
  /** 透传给 `n-form` 的属性 */
  props?: FormOption['props']
  /** 每一个表单项的默认配置 */
  column?: NpFormColumnConfigProps
  /** 底部的默认配置，`option.footer` 中的同名配置优先级更高 */
  footer?: NpFormFooterConfigProps
}
