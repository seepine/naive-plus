---
url: /form/footer/index.md
---
# np-form 自定义底部

通过 `footer` 属性自定义底部。

```vue
<template>
  <np-form :option="option" />
</template>
<script setup lang="tsx">
import type { FormOption } from 'naive-plus'
import { NButton } from 'naive-ui'

const option: FormOption = {
  footer: {
    submitBtn: {
      props: {
        block: true,
      },
    },
    resetBtn: false,
    prefixRender: () => <span style="width:40px">前缀</span>,
    suffixRender: () => <NButton onClick={() => {}}>自定义按钮</NButton>,
  },
  onSubmit: () =>
    new Promise<void>(resolve => setTimeout(() => resolve(), 1200)),
  columns: [
    { label: '姓名', key: 'fullName' },
    { label: '电话', key: 'tel', type: 'number' },
    {
      label: '性别',
      key: 'gender',
      type: 'radio',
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

## 渲染上下文

`prefixRender` / `suffixRender` 的第二个参数为表单上下文 `FormCtx`，可在自定义内容中主动操作表单。

```vue
<template>
  <np-form :option="option" />
</template>
<script setup lang="tsx">
import type { FormOption } from 'naive-plus'
import { NButton, NSpace } from 'naive-ui'

const option: FormOption = {
  columns: [
    {
      label: '姓名',
      key: 'fullName',
      rule: { required: true, message: '姓名不能为空' },
    },
    { label: '电话', key: 'tel' },
  ],
  footer: {
    prefixRender: data => <span>当前姓名：{data.fullName || '未填写'}</span>,
    suffixRender: (_data, ctx) => (
      <NSpace>
        <NButton
          onClick={() =>
            ctx.setFeedbackFields(['fullName'], '请确认姓名', 'warning')
          }
        >
          设置姓名反馈
        </NButton>
        <NButton onClick={() => ctx.setFeedback('底部提示', 'warning')}>
          设置底部反馈
        </NButton>
      </NSpace>
    ),
  },
}
</script>
```

| 属性/方法 | 说明 | 类型 |
| ---- | ---- | ---- |
| data | 当前表单数据（只读），始终为最新值 | `FormData` |
| setData | 设置表单数据，完全覆盖 | `(newData: FormData) => void` |
| submit | 主动提交表单，会先校验再执行 `onSubmit` | `() => Promise<void>` |
| validateFields | 校验指定字段，支持 `__` 前缀匹配 | `(fields: string \| string[]) => Promise<void>` |
| setFeedback | 设置底部自身的校验反馈，`feedback` 为 `undefined` 时清除 | `(feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |
| setFeedbackFields | 设置指定字段的校验反馈，用于跨表单项设置，`feedback` 为 `undefined` 时清除 | `(fields: string[], feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |

`submit` / `reset` 执行时会清除底部与各表单项的自定义校验反馈。

## 右对齐

通过 `align="right"` 让底部内容靠右对齐，提交异常时的校验反馈也会同步靠右。

```vue
<template>
  <np-form :option="option" />
</template>
<script setup lang="tsx">
import type { FormOption } from 'naive-plus'

const option: FormOption = {
  footer: {
    // 底部内容靠右对齐，校验反馈信息同步靠右
    align: 'right',
  },
  // 提交异常时，错误信息会展示在底部表单项的校验反馈中
  onSubmit: () => {
    throw new Error('提交失败，请稍后重试')
  },
  columns: [
    { label: '姓名', key: 'fullName' },
    { label: '电话', key: 'tel', type: 'number' },
  ],
}
</script>
```

## 组件配置

### FormOption Props

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| footer | 底部属性，`false` 则隐藏整个底部 | boolean / [FooterProps](#footer-props) | - |

### Footer Props

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| submitBtn | 提交按钮配置，`false` 表示不显示 | `false \| { text?, size?, props? }` | 显示 |
| resetBtn | 重置按钮配置，`false` 表示不显示 | `false \| { text?, size?, props? }` | 显示 |
| submitErrorFeedback | 提交（onSubmit）异常时，是否将错误信息展示在底部表单项的校验反馈中 | boolean | true |
| align | 底部内容对齐方式，`right` 时靠右对齐且校验反馈同步靠右 | `'left' \| 'right'` | `'left'` |
| prefixRender | 前缀渲染函数，`ctx` 可主动操作表单 | `(data, ctx)=>VNode` | - |
| suffixRender | 后缀渲染函数，`ctx` 可主动操作表单 | `(data, ctx)=>VNode` | - |

## 全局默认配置

`formItemProps` / `style` / `align` / `submitErrorFeedback` / `submitBtn` / `resetBtn` 支持通过 [NpConfigProvider](/components/np-config-provider/) 设置全局默认值，`option.footer` 中的同名配置优先级更高；`option.footer` 传 `false` 时仍然隐藏整个底部。

```vue
<np-config-provider
  :component-options="{
    Form: {
      footer: {
        align: 'right',
        submitBtn: { text: '保存' },
      },
    },
  }"
>
  <np-form :option="option" />
</np-config-provider>
```

`prefixRender` / `suffixRender` 属于内容渲染，需在使用处指定。

按钮文案优先级：`submitBtn.text` / `resetBtn.text` > `NpConfigProvider` 的 `componentOptions.Form.footer` > [locale](/components/np-config-provider/#多语言) 语言包。需要多语言时优先使用 `locale`。
