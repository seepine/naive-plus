---
permalink: /en/form/options/
lang: en-US
---

# np-form Dictionary Options

Specify options through `options`. See the example code for usage.

<demo src="../__demos__/options.en.vue"></demo>

## Component Configuration

### FormColumn Props

| Prop | Description | Type | Default |
| ---- | ---- | ---- | ---- |
| options | Options, supported by `radio/checkbox/select/cascader/autoComplete/transfer/tree` types | `Array<any> / (data, ctx)=>Array<any> \| Promise<Array<any>>` | - |
