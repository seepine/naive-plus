---
permalink: /form/base/
---

# np-form 表单

配置驱动视图的表单，通过 `columns` 动态生成表单，用法简单且具有高扩展性。

## 基础用法

表单项主要通过 `label, key, type` 用以设置表单显示标签、表单属性和表单项类型。
更多配置在设置了 `type` 表单项类型后，根据实际类型的 `props` 而定。

<demo src="../__demos__/basic.vue"></demo>

## 组件配置

### Props

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| option | 配置参数 | [FormOption](#formoption) | - |

### Methods
通过 `ref` 获取表单实例后，可调用以下主动方法，详见 [主动方法](/form/imperative/)。

| 方法 | 说明 | 类型 |
| ---- | ---- | ---- |
| submit | 主动提交表单 | `() => Promise<void>` |
| reset | 重置表单并触发 `onReset` | `() => Promise<void>` |
| validateFields | 校验指定字段，支持 `__` 前缀匹配 | `(fields: string \| string[]) => Promise<void>` |

## 类型定义

组件导出以下类型定义

```ts
import type { FormOption } from 'naive-plus'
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
| formItemProps | 表单项 Props，会透传给 `n-form-item-gi`，支持 `span` / `offset` | object | - |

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
