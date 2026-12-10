---
permalink: /en/form/base/
lang: en-US
---

# np-form Form

A configuration-driven form that dynamically generates the form through `columns`, simple to use and highly extensible.

## Basic Usage

Form fields are mainly configured with `label`, `key`, `type` to set the form label, form field and field type. More config depends on the `props` of the actual type once `type` is set.

<demo src="../__demos__/basic.en.vue"></demo>

## Component Configuration

### Props

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| option | Configuration | [FormOption](#formoption) | - |

### Methods

After getting the form instance via `ref`, you can imperatively call the following methods. See [Imperative Methods](/en/form/imperative/).

| Method | Description | Type |
| ---- | ---- | ---- |
| submit | Submit the form manually; resolves the submit result | `() => Promise<FormValidateResult>` |
| reset | Reset the form and trigger `onReset` | `() => Promise<void>` |
| validateFields | Validate the given fields; resolves the validation result | `(fields: string \| string[]) => Promise<FormValidateResult>` |

## Types

The component exports the following type definitions:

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

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| columns | Form fields | Array<[FormColumn](#formcolumn)> | - |
| onSubmit | Submit event, `ctx.setFeedback` targets the footer | `(data, ctx)=>void \| Promise<void>` | - |
| onReset | Reset event, `ctx.setFeedback` targets the footer | `(data, ctx)=>void \| Promise<void>` | - |
| props | Form props | object | - |
| grid | Grid layout config, see [Grid Layout](/en/form/grid/) | object | - |

### FormColumn

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| label | Field label | string / `(data, ctx)=>VNode` | - |
| key | Form field name | string | - |
| type | Form field type | string / `(data, ctx)=>VNode` | - |
| defaultValue | Default value | any | - |
| options | Dictionary options, e.g. checkbox, select, etc. | `Array<any>` / `(data, ctx)=>Array<any> \| Promise<Array<any>>` | - |
| props | Component props, passed through to the actual component | object | - |
| formItemProps | Form item props; supports `span` / `offset` and more | object | - |

### FormCtx

| Prop / Method | Description | Type |
| ---- | ---- | ---- |
| data | Current form data (readonly), always up to date | `FormData` |
| setData | Set form data, fully replaces the current data | `(newData: FormData) => void` |
| validate | Validate the whole form; returns `errors` when validation fails | `() => Promise<FormValidateResult>` |
| submit | Submit the form; validates first and then runs `onSubmit`; resolves the submit result | `() => Promise<FormValidateResult>` |
| validateFields | Validate the given fields; resolves the validation result | `(fields: FormFieldKey<FormData> \| FormFieldKey<FormData>[]) => Promise<FormValidateResult>` |
| restoreValidation | Clear the validation state and feedback of the whole form | `() => void` |
| setFeedback | Set the validation feedback of the current form item; pass `undefined` to clear it | `(feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |
| setFeedbackFields | Set the validation feedback of the given fields across form items; pass `undefined` to clear it | `(fields: FormFieldKey<FormData> \| FormFieldKey<FormData>[], feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |

`FormFieldKey` is a form field name.

None of `submit`, `validate` and `validateFields` rejects; all resolve `{ success: true }` or `{ success: false, errors }`. `validate` returns `errors` when validation fails; `validateFields` only validates the given fields; `submit` returns the same result and resolves `errors: []` when `onSubmit` throws (the error message is shown in the footer by default). `setFeedback` targets the current form item; use `setFeedbackFields` for field feedback in a `render` column; in `onSubmit` / `onReset` and footer render functions it targets the footer.

## Global Defaults

Use [NpConfigProvider](/en/components/np-config-provider/) to configure `enterSubmitMode` / `grid` / `props` and the default `column` of every form item. The same config in `option` always wins.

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
