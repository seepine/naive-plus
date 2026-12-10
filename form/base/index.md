---
url: /form/base/index.md
---
# np-form 表单

配置驱动视图的表单，通过 `columns` 动态生成表单，用法简单且具有高扩展性。

## 基础用法

表单项主要通过 `label, key, type` 用以设置表单显示标签、表单属性和表单项类型。
更多配置在设置了 `type` 表单项类型后，根据实际类型的 `props` 而定。

```vue
<template>
  <div>
    {{ data }}
    <np-form v-model="data" :option="option" />
  </div>
</template>
<script setup lang="ts">
import type { FormOption } from 'naive-plus'
import { ref, h } from 'vue'

type User = {
  fullName?: string
  tel?: number
  age?: number
  gender?: 'man' | 'feman'
  hobby?: Array<'唱' | '跳' | 'rapper'>
}

const data = ref<User>({
  hobby: ['唱'],
})

const option: FormOption<User> = {
  onSubmit: async form => {
    console.log('点击了提交', form)
    await new Promise<void>(resolve => setTimeout(() => resolve(), 1200))
  },
  onReset: form => {
    console.log('点击了重置', form)
  },
  columns: [
    {
      label: '姓名',
      key: 'fullName',
    },
    {
      label: '电话',
      key: 'tel',
      type: 'number',
    },
    {
      label: '年龄',
      key: 'age',
      // type 声明内部使用的组件，例如 number 为 naive-ui 的 n-input[type=number] 组件
      type: 'number',
      // 透传给组件的属性，拥有哪些属性可查看 naive-ui 的 InputProps
      props: {
        min: 0,
        max: 99,
      },
      // 透传给组件的插槽，拥有哪些插槽可查看 naive-ui 的 InputSlots
      slots: {
        suffix: () => [h('span', null, '岁')],
      },
    },
    {
      label: '性别',
      key: 'gender',
      type: 'radio',
      defaultValue: 'man',
      options: [
        { label: '男', value: 'man' },
        { label: '女', value: 'feman' },
      ],
    },
    {
      label: '喜好',
      key: 'hobby',
      type: 'checkbox',
      options: ['唱', '跳', 'rapper'],
    },
  ],
}
</script>
```

## 组件配置

### Props

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| option | 配置参数 | [FormOption](#formoption) | - |

### Methods

通过 `ref` 获取表单实例后，可调用以下主动方法，详见 [主动方法](/form/imperative/)。

| 方法 | 说明 | 类型 |
| ---- | ---- | ---- |
| submit | 主动提交表单，返回提交结果 | `() => Promise<FormValidateResult>` |
| reset | 重置表单并触发 `onReset` | `() => Promise<void>` |
| validateFields | 校验指定字段，返回校验结果 | `(fields: string \| string[]) => Promise<FormValidateResult>` |

## 类型定义

组件导出以下类型定义

```ts
import type {
  FormOption,
  FormColumn,
  FormCtx,
  FormValidateResult,
  FormFieldKey,
} from 'naive-plus'
```

### FormOption

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| columns | 表单项 | Array<[FormColumn](#formcolumn)> | - |
| onSubmit | 提交事件，`ctx.setFeedback` 作用于底部 | `(data, ctx)=>void \| Promise<void>` | - |
| onReset | 重置事件，`ctx.setFeedback` 作用于底部 | `(data, ctx)=>void \| Promise<void>` | - |
| props | 表单属性 | object | - |
| grid | 栅格布局配置，详见 [栅格布局](/form/grid/) | object | - |

### FormColumn

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| label | 字段标签名称 | string / `(data, ctx)=>VNode` | - |
| key | 表单字段名称 | string | - |
| type | 表单项类型 | string / `(data, ctx)=>VNode` | - |
| defaultValue | 表单项默认值 | any | - |
| options | 字典项，例如 checkbox、select 等 | `Array<any>` / `(data, ctx)=>Array<any> \| Promise<Array<any>>` | - |
| props | 组件 Props，会透传给实际组件 | object | - |
| formItemProps | 表单项属性，支持 `span` / `offset` 等 | object | - |

### FormCtx

| 属性/方法 | 说明 | 类型 |
| ---- | ---- | ---- |
| data | 当前表单数据（只读），始终为最新值 | `FormData` |
| setData | 设置表单数据，完全覆盖 | `(newData: FormData) => void` |
| validate | 校验整个表单，校验未通过时返回 `errors` | `() => Promise<FormValidateResult>` |
| submit | 主动提交表单，会先校验再执行 `onSubmit`，返回提交结果 | `() => Promise<FormValidateResult>` |
| validateFields | 校验指定字段，返回校验结果 | `(fields: FormFieldKey<FormData> \| FormFieldKey<FormData>[]) => Promise<FormValidateResult>` |
| restoreValidation | 清除整个表单的校验状态与反馈 | `() => void` |
| setFeedback | 设置当前表单项的校验反馈，`feedback` 为 `undefined` 时清除 | `(feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |
| setFeedbackFields | 设置指定字段的校验反馈，用于跨表单项设置，`feedback` 为 `undefined` 时清除 | `(fields: FormFieldKey<FormData> \| FormFieldKey<FormData>[], feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |

`FormFieldKey` 即表单字段名。

`submit`、`validate` 与 `validateFields` 均不会 reject，返回 `{ success: true }` 或 `{ success: false, errors }`：`validate` 校验未通过时返回 `errors`；`validateFields` 只校验指定字段；`submit` 校验未通过时返回同一结果，`onSubmit` 抛错时 `errors` 为空数组（错误信息默认展示在底部）。`setFeedback` 作用于当前表单项；`render` 列请使用 `setFeedbackFields` 设置字段反馈；`onSubmit` / `onReset` 与底部渲染函数中的 `setFeedback` 作用于底部。

## 全局默认值

可通过 [NpConfigProvider](/components/np-config-provider/) 统一配置 `enterSubmitMode` / `grid` / `props`，以及每个表单项的默认 `column`，`option` 中的同名配置优先级更高。

```vue
<np-config-provider
  :component-options="{
    Form: {
      enterSubmitMode: 'all',
      grid: { cols: 24, xGap: 12 },
      props: { labelWidth: 100 },
      column: { formItemProps: { labelWidth: 100 }, props: { size: 'small' } },
    },
  }"
>
  <np-form v-model="data" :option="option" />
</np-config-provider>
```
