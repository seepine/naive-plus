---
permalink: /form/rules/
---

# np-form 规则校验

通过 `rule` 指定校验规则。

<demo src="../__demos__/rules.vue"></demo>

## 组件配置

### FormColumn Props

| 属性 | 说明 | 类型 | 默认值 |
| ---- | ---- | ---- | ---- |
| rule | 校验规则 | `FormItemRule / FormItemRule[] / (data, ctx)=>FormItemRule \| FormItemRule[] \| Promise<FormItemRule \| FormItemRule[]>` | - |
