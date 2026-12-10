---
permalink: /en/form/imperative/
lang: en-US
---

# np-form Imperative Methods

After getting the form instance via `ref`, you can imperatively call `submit`, `reset`, and `validateFields`.

- `submit`: trigger form submission manually. Behaves like the submit button — validates first, then runs `onSubmit`. It resolves `{ success: true }` or `{ success: false, errors }` (it never rejects).
- `reset`: trigger form reset manually. Behaves like the reset button — clears validation and runs `onReset`.
- `validateFields`: validate the specified fields by name. Resolves `{ success: true }` or `{ success: false, errors }` (it never rejects).

> The instance `validate` is the naive-ui native method and rejects when validation fails; use `submit` or `validateFields` when you need the result object.

<demo src="../__demos__/imperative.en.vue"></demo>

## Component Configuration

### FormInst methods

| Method | Description | Type |
| ---- | ---- | ---- |
| submit | Submit the form manually; resolves the submit result | `() => Promise<FormValidateResult>` |
| reset | Reset the form manually | `() => Promise<void>` |
| validateFields | Validate the given fields; resolves the validation result | `(fields: string \| string[]) => Promise<FormValidateResult>` |
