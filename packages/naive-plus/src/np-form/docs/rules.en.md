---
permalink: /en/form/rules/
lang: en-US
---

# np-form Rules Validation

Specify validation rules through `rule`.

<demo src="../__demos__/rules.en.vue"></demo>

## Component Configuration

### FormColumn Props

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| rule | Validation rules | `FormItemRule / FormItemRule[] / (data, ctx)=>FormItemRule \| FormItemRule[] \| Promise<FormItemRule \| FormItemRule[]>` | - |
