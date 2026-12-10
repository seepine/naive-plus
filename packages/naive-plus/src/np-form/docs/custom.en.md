---
permalink: /en/form/custom/
lang: en-US
---

# np-form Custom Type

## Custom Type

In addition to built-in components, the `type` of a form field also supports custom `VNode`.

<demo src="../__demos__/custom-type.en.vue"></demo>

## Fully Custom Render

Use `render` to fully customize the render, e.g. for a grouped form.

<demo src="../__demos__/custom-render.en.vue"></demo>

## Component Configuration

### FormColumn Props

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| type | Type function, only renders the input area | `(data: AnyObject, ctx: FormCtx)=>VNode` | - |
| render | Render function, renders the entire form-item | `(data: AnyObject, ctx: FormCtx)=>VNode` | - |

The second argument `FormCtx` can be used to operate the form: `setFeedback` in `type` targets the current form item. A `render` column has no form item of its own, so use `setData` / `submit` / `validateFields` / `setFeedbackFields`. See [Footer - Render Context](/en/form/footer/#render-context) for details.
