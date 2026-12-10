<template>
  <div>
    {{ data }}
    <np-form v-model="data" :option="option" />
  </div>
</template>
<script setup lang="tsx">
import type { FormOption } from 'naive-plus'
import { NButton, NInput } from 'naive-ui'
import { ref } from 'vue'

type User = {
  fullName?: string
  tel?: number
  range: string[]
}

const data = ref<User>()

const option: FormOption<User> = {
  columns: [
    { label: 'Name', key: 'fullName' },
    { label: 'Phone', key: 'tel', type: 'number' },
    {
      label: 'Custom Component',
      key: 'range',
      defaultValue: ['', ''],
      type: (form, ctx) => {
        return (
          <div style="display:flex; align-items:center; gap: 8px;">
            <NInput
              value={form.range?.[0]}
              onUpdateValue={(val: string) =>
                ctx.setData({ ...form, range: [val, form.range?.[1] ?? ''] })
              }
            ></NInput>
            <span>~</span>
            <NInput
              value={form.range?.[1]}
              onUpdateValue={(val: string) =>
                ctx.setData({ ...form, range: [form.range?.[0] ?? '', val] })
              }
            ></NInput>
            <NButton
              size="small"
              onClick={() =>
                ctx.setFeedback('Please confirm the range', 'warning')
              }
            >
              Tip
            </NButton>
          </div>
        )
      },
    },
  ],
}
</script>
