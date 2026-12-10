<template>
  <np-form :option="option" />
</template>
<script setup lang="tsx">
import type { FormOption } from 'naive-plus'
import { NButton, NSpace } from 'naive-ui'

const option: FormOption = {
  columns: [
    {
      label: 'Name',
      key: 'fullName',
      rule: { required: true, message: 'Name is required' },
    },
    { label: 'Tel', key: 'tel' },
  ],
  footer: {
    prefixRender: data => <span>Current name: {data.fullName || 'Empty'}</span>,
    suffixRender: (_data, ctx) => (
      <NSpace>
        <NButton
          onClick={() =>
            ctx.setFeedbackFields(
              ['fullName'],
              'Please confirm name',
              'warning'
            )
          }
        >
          Set name feedback
        </NButton>
        <NButton onClick={() => ctx.setFeedback('Footer tip', 'warning')}>
          Set footer feedback
        </NButton>
      </NSpace>
    ),
  },
}
</script>
