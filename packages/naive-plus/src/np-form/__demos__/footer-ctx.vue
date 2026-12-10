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
