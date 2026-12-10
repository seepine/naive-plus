---
permalink: /en/form/footer/
lang: en-US
---

# np-form Custom Footer

Customize the footer through the `footer` prop.

<demo src="../__demos__/footer.en.vue"></demo>

## Render Context

The second argument of `prefixRender` / `suffixRender` is the form context `FormCtx`, which can be used to operate the form from custom content.

<demo src="../__demos__/footer-ctx.en.vue"></demo>

| Prop / Method | Description | Type |
| ---- | ---- | ---- |
| data | Current form data (readonly), always up to date | `FormData` |
| setData | Set form data, fully replaces the current data | `(newData: FormData) => void` |
| submit | Submit the form; validates first and then runs `onSubmit` | `() => Promise<void>` |
| validateFields | Validate the given fields, supports `__` prefix matching | `(fields: string \| string[]) => Promise<void>` |
| setFeedback | Set the footer's own validation feedback; pass `undefined` to clear it | `(feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |
| setFeedbackFields | Set the validation feedback of the given fields across form items; pass `undefined` to clear it | `(fields: string[], feedback?: string, status?: 'error' \| 'success' \| 'warning') => void` |

`submit` / `reset` clear the custom validation feedback of the footer and all form items.

## Align Right

Set `align="right"` to align the footer content to the end. The validation feedback is aligned to the end as well.

<demo src="../__demos__/footer-align.en.vue"></demo>

## Component Configuration

### FormOption Props

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| footer | Footer config; set to `false` to hide the whole footer | boolean / [FooterProps](#footer-props) | - |

### Footer Props

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| submitBtn | Submit button config, `false` to hide it | `false \| { text?, size?, props? }` | shown |
| resetBtn | Reset button config, `false` to hide it | `false \| { text?, size?, props? }` | shown |
| submitErrorFeedback | Whether to show the submit (`onSubmit`) error message as the feedback of the footer form item | boolean | true |
| align | Footer content alignment; `right` aligns to the end and moves the validation feedback to the end as well | `'left' \| 'right'` | `'left'` |
| prefixRender | Prefix render function; `ctx` can operate the form | `(data, ctx)=>VNode` | - |
| suffixRender | Suffix render function; `ctx` can operate the form | `(data, ctx)=>VNode` | - |

## Global Defaults

`formItemProps` / `style` / `align` / `submitErrorFeedback` / `submitBtn` / `resetBtn` can be set globally through [NpConfigProvider](/en/components/np-config-provider/). The same config in `option.footer` takes priority, and `option.footer: false` still hides the whole footer.

```vue
<np-config-provider
  :component-options="{
    Form: {
      footer: {
        align: 'right',
        submitBtn: { text: 'Save' },
      },
    },
  }"
>
  <np-form :option="option" />
</np-config-provider>
```

`prefixRender` / `suffixRender` are content render functions, specify them at the usage site.

Button text priority: `submitBtn.text` / `resetBtn.text` > `componentOptions.Form.footer` of `NpConfigProvider` > the [locale](/en/components/np-config-provider/#locale) messages. Prefer `locale` when you need i18n.
