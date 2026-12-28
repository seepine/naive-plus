import { defineComponent, h, nextTick, ref } from 'vue'
import { mount, flushPromises } from '@vue/test-utils'
import { describe, test, expect, vi } from 'vitest'
import {
  NDatePicker,
  NDynamicTags,
  NForm,
  NFormItemGi,
  NGrid,
  NInput,
  NSelect,
} from 'naive-ui'
import { NpForm } from '../index'
import type {
  FormCtx,
  FormInst,
  FormOption,
  FormValidateResult,
} from '../src/interface'

describe('NpForm', () => {
  test('render', async () => {
    const wrapper = mount(NpForm, {
      props: {
        option: {
          columns: [],
        },
      },
    })
    await nextTick()
    expect(wrapper.html()).include('np-form')
  })

  test('reset clears input display after model data resets', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
        },
        {
          label: '电话',
          key: 'tel',
          type: 'number',
        },
        {
          label: '年龄最大值',
          key: 'ageMax',
          type: 'number',
          defaultValue: 50,
        },
      ],
    }

    const wrapper = mount(
      defineComponent({
        setup() {
          const data = ref<Record<string, any>>()
          return () =>
            h(NpForm, {
              modelValue: data.value,
              'onUpdate:modelValue': value => {
                data.value = value
              },
              option,
            })
        },
      })
    )

    const inputs = wrapper.findAll('input')
    await inputs[0].setValue('张三')
    await inputs[1].setValue('13800138000')

    expect((inputs[0].element as HTMLInputElement).value).toBe('张三')
    expect((inputs[1].element as HTMLInputElement).value).toBe('13800138000')

    const resetButton = wrapper
      .findAll('button')
      .find(button => button.text() === '重置')
    await resetButton?.trigger('click')
    await nextTick()

    expect((inputs[0].element as HTMLInputElement).value).toBe('')
    expect((inputs[1].element as HTMLInputElement).value).toBe('')
    expect((inputs[2].element as HTMLInputElement).value).toBe('50')
  })

  test('submit error shows in footer form item feedback', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      onSubmit: () => {
        throw new Error('提交失败啦')
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const submitButton = wrapper
      .findAll('button')
      .find(button => button.text() === '提交')
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()

    expect(wrapper.find('.n-form-item-feedback').text()).toContain('提交失败啦')
  })

  test('footer render receives form ctx', async () => {
    let prefixData: Record<string, any> | undefined
    let prefixCtx: FormCtx | undefined
    let suffixData: Record<string, any> | undefined
    let suffixCtx: FormCtx | undefined
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        prefixRender: (data, ctx) => {
          prefixData = data
          prefixCtx = ctx
          return h('span', { class: 'prefix' }, 'prefix')
        },
        suffixRender: (data, ctx) => {
          suffixData = data
          suffixCtx = ctx
          return h('span', { class: 'suffix' }, 'suffix')
        },
      },
    }
    mount(NpForm, { props: { option } })
    await nextTick()

    expect(prefixData).toEqual({})
    expect(prefixData).toBe(suffixData)
    expect(typeof prefixCtx!.setData).toBe('function')
    expect(typeof prefixCtx!.validate).toBe('function')
    expect(typeof prefixCtx!.submit).toBe('function')
    expect(typeof prefixCtx!.validateFields).toBe('function')
    expect(typeof prefixCtx!.restoreValidation).toBe('function')
    expect(typeof prefixCtx!.setFeedback).toBe('function')
    expect(typeof prefixCtx!.setFeedbackFields).toBe('function')
    // 同一个表单内 ctx 应保持稳定，便于在渲染函数中直接使用
    expect(suffixCtx).toBe(prefixCtx)
  })

  test('form ctx can update data, submit and feedback', async () => {
    let ctx: FormCtx
    const onSubmit = vi.fn()
    const option: FormOption<Record<string, any>> = {
      columns: [
        { label: '姓名', key: 'fullName' },
        { label: '电话', key: 'tel' },
      ],
      onSubmit,
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    // setData 会完全覆盖当前数据，且 ctx.data 始终为最新数据
    ctx!.setData({ fullName: '张三', tel: '123' })
    await nextTick()
    expect(ctx!.data).toEqual({ fullName: '张三', tel: '123' })
    ctx!.setData({ fullName: '李四' })
    await nextTick()
    expect(ctx!.data).toEqual({ fullName: '李四' })
    expect(
      (wrapper.findAll('input')[0].element as HTMLInputElement).value
    ).toBe('李四')

    // 设置指定字段的反馈
    ctx!.setFeedbackFields(['tel'], '电话格式有误', 'warning')
    await nextTick()
    const telFeedback = wrapper
      .findAll('.n-form-item')[1]
      .find('.n-form-item-feedback')
    expect(telFeedback.text()).toContain('电话格式有误')
    expect(telFeedback.classes()).toContain('n-form-item-feedback--warning')

    // 设置底部反馈
    ctx!.setFeedback('底部提示', 'success')
    await nextTick()
    const items = wrapper.findAll('.n-form-item')
    const footerFeedback = items[items.length - 1].find('.n-form-item-feedback')
    expect(footerFeedback.text()).toContain('底部提示')
    expect(footerFeedback.classes()).toContain('n-form-item-feedback--success')

    // 不传 feedback 时清除反馈
    ctx!.setFeedbackFields(['tel'])
    ctx!.setFeedback()
    await nextTick()
    expect(wrapper.text()).not.toContain('电话格式有误')
    expect(wrapper.text()).not.toContain('底部提示')

    // ctx.submit 与底部提交按钮行为一致
    ctx!.submit()
    await flushPromises()
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  test('custom type receives form ctx and can set item feedback', async () => {
    let typeCtx: FormCtx | undefined
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '自定义',
          key: 'custom',
          type: (_data, ctx) => {
            typeCtx = ctx
            return h('span', { class: 'custom-type' }, 'custom')
          },
        },
      ],
      footer: false,
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    expect(typeCtx!.data).toEqual({})
    expect(typeof typeCtx!.submit).toBe('function')
    expect(typeof typeCtx!.validateFields).toBe('function')
    expect(typeof typeCtx!.setFeedbackFields).toBe('function')

    // type 的 setFeedback 作用于当前表单项
    typeCtx!.setFeedback('自定义反馈', 'warning')
    await nextTick()
    const feedback = wrapper.find('.n-form-item-feedback')
    expect(feedback.text()).toContain('自定义反馈')
    expect(feedback.classes()).toContain('n-form-item-feedback--warning')
  })

  test('custom render receives form ctx', async () => {
    let renderCtx: FormCtx | undefined
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          render: (_data, ctx) => {
            renderCtx = ctx
            return h('span', { class: 'custom-render' }, 'custom')
          },
        },
      ],
      footer: false,
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    expect(renderCtx!.data).toEqual({})
    expect(typeof renderCtx!.submit).toBe('function')
    expect(typeof renderCtx!.validateFields).toBe('function')
    expect(typeof renderCtx!.setFeedbackFields).toBe('function')

    renderCtx!.setData({ fullName: '张三' })
    await nextTick()
    expect(renderCtx!.data).toEqual({ fullName: '张三' })
    expect(wrapper.find('.custom-render').exists()).toBe(true)
  })

  test('onChange receives form ctx', async () => {
    let changeCtx: FormCtx | undefined
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          onChange: (_value, ctx) => {
            changeCtx = ctx
          },
        },
      ],
      footer: false,
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    await wrapper.find('input').setValue('张三')
    await nextTick()

    expect(changeCtx!.data).toMatchObject({ fullName: '张三' })
    expect(typeof changeCtx!.submit).toBe('function')
    expect(typeof changeCtx!.validateFields).toBe('function')
    expect(typeof changeCtx!.setFeedbackFields).toBe('function')

    // onChange 的 setFeedback 作用于当前表单项
    changeCtx!.setFeedback('姓名需确认', 'warning')
    await nextTick()
    const feedback = wrapper.find('.n-form-item-feedback')
    expect(feedback.text()).toContain('姓名需确认')
    expect(feedback.classes()).toContain('n-form-item-feedback--warning')

    // onChange 的 setData 同样完全覆盖
    changeCtx!.setData({ fullName: '李四' })
    await nextTick()
    expect(changeCtx!.data).toEqual({ fullName: '李四' })
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe(
      '李四'
    )
  })

  test('RunWithCtx callbacks receive form ctx', async () => {
    let labelCtx: FormCtx | undefined
    let displayCtx: FormCtx | undefined
    let ruleCtx: FormCtx | undefined
    let optionsCtx: FormCtx | undefined
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: (_data, ctx) => {
            labelCtx = ctx
            return h('span', { class: 'custom-label' }, '姓名')
          },
          key: 'fullName',
          display: (_data, ctx) => {
            displayCtx = ctx
            return true
          },
          rule: (_data, ctx) => {
            ruleCtx = ctx
            return { required: true, message: '请输入姓名' }
          },
          type: 'select',
          options: (_data, ctx) => {
            optionsCtx = ctx
            return [{ label: '北京', value: 'beijing' }]
          },
        },
      ],
      footer: false,
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    expect(labelCtx).toBeDefined()
    expect(displayCtx).toBeDefined()
    expect(ruleCtx).toBeDefined()
    expect(optionsCtx).toBeDefined()
    expect(displayCtx!.data).toEqual({})
    expect(typeof displayCtx!.setFeedback).toBe('function')
    expect(typeof ruleCtx!.submit).toBe('function')
    expect(typeof optionsCtx!.validateFields).toBe('function')
    expect(typeof labelCtx!.setFeedbackFields).toBe('function')
    expect(wrapper.find('.custom-label').text()).toBe('姓名')
    expect(wrapper.findComponent(NSelect).props('options')).toEqual([
      { label: '北京', value: 'beijing' },
    ])
  })

  test('onSubmit and onReset receive form ctx', async () => {
    let submitCtx: FormCtx | undefined
    let resetCtx: FormCtx | undefined
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      onSubmit: (_data, ctx) => {
        submitCtx = ctx
        ctx.setFeedback('提交成功提示', 'success')
      },
      onReset: (_data, ctx) => {
        resetCtx = ctx
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const submitButton = wrapper
      .findAll('button')
      .find(button => button.text() === '提交')
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()

    expect(submitCtx).toBeDefined()
    expect(typeof submitCtx!.setData).toBe('function')
    expect(typeof submitCtx!.validateFields).toBe('function')
    expect(typeof submitCtx!.setFeedbackFields).toBe('function')
    // onSubmit 的 setFeedback 作用于底部
    const items = wrapper.findAll('.n-form-item')
    const footerFeedback = items[items.length - 1].find('.n-form-item-feedback')
    expect(footerFeedback.text()).toContain('提交成功提示')
    expect(footerFeedback.classes()).toContain('n-form-item-feedback--success')

    const resetButton = wrapper
      .findAll('button')
      .find(button => button.text() === '重置')
    await resetButton?.trigger('click')
    await flushPromises()

    expect(resetCtx).toBeDefined()
    expect(resetCtx!.data).toEqual({})
  })

  test('footer feedback survives v-model echo after data change', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount({
      setup() {
        const data = ref<Record<string, any>>({})
        return () =>
          h(NpForm, {
            modelValue: data.value,
            'onUpdate:modelValue': (value: Record<string, any>) => {
              data.value = value
            },
            option,
          })
      },
    })
    await nextTick()

    ctx!.setData({ fullName: '张三' })
    ctx!.setFeedback('底部提示', 'warning')
    // 等待 data-change 与 modelValue 的节流回写
    await new Promise(resolve => setTimeout(resolve, 300))
    await nextTick()
    expect(wrapper.text()).toContain('底部提示')
  })

  test('submit and reset clear item feedback', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    // 支持单个字段与字段数组两种写法
    ctx!.setFeedbackFields('fullName', '姓名需确认', 'warning')
    await nextTick()
    expect(wrapper.text()).toContain('姓名需确认')

    ctx!.setFeedbackFields(['fullName'], '姓名需确认', 'warning')
    await nextTick()
    expect(wrapper.text()).toContain('姓名需确认')

    // 提交时清除表单项反馈
    await ctx!.submit()
    await flushPromises()
    expect(wrapper.text()).not.toContain('姓名需确认')

    ctx!.setFeedbackFields(['fullName'], '姓名需确认', 'warning')
    await nextTick()
    expect(wrapper.text()).toContain('姓名需确认')

    // 重置时清除表单项反馈
    const resetButton = wrapper
      .findAll('button')
      .find(button => button.text() === '重置')
    await resetButton?.trigger('click')
    await flushPromises()
    expect(wrapper.text()).not.toContain('姓名需确认')
  })

  test('submit error can be disabled by submitErrorFeedback', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: { submitErrorFeedback: false },
      onSubmit: () => {
        throw new Error('提交失败啦')
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const submitButton = wrapper
      .findAll('button')
      .find(button => button.text() === '提交')
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()

    expect(wrapper.text()).not.toContain('提交失败啦')
  })

  test('submit success clears footer feedback', async () => {
    let shouldFail = true
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      onSubmit: () => {
        if (shouldFail) {
          throw new Error('提交失败啦')
        }
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const submitButton = wrapper
      .findAll('button')
      .find(button => button.text() === '提交')
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()
    expect(wrapper.find('.n-form-item-feedback').text()).toContain('提交失败啦')

    shouldFail = false
    // 等待按钮节流（throttleDelay 默认 350ms）结束
    await new Promise(resolve => setTimeout(resolve, 400))
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()
    expect(wrapper.text()).not.toContain('提交失败啦')
  })

  test('footer align defaults to left', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const footer = wrapper.find('.np-form__footer')
    expect((footer.element as HTMLElement).style.justifyContent).toBe('start')
  })

  test('footer submit/reset buttons support size config', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        submitBtn: { size: 'small' },
        resetBtn: { size: 'large' },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const buttons = wrapper.findAll('.np-form__footer button')
    expect(buttons[0].classes()).toContain('n-button--small-type')
    expect(buttons[1].classes()).toContain('n-button--large-type')
  })

  test('footer align right aligns content and feedback to the end', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: { align: 'right' },
      onSubmit: () => {
        throw new Error('提交失败啦')
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const footer = wrapper.find('.np-form__footer')
    expect((footer.element as HTMLElement).style.justifyContent).toBe('end')

    const submitButton = wrapper
      .findAll('button')
      .find(button => button.text() === '提交')
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()

    const feedbackWrappers = wrapper.findAll('.n-form-item-feedback-wrapper')
    expect(
      feedbackWrappers[feedbackWrappers.length - 1].attributes('style')
    ).toContain('text-align: end')
  })

  test('renders tag type with NDynamicTags', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '标签', key: 'tags', type: 'tag' }],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()
    expect(wrapper.findComponent(NDynamicTags).exists()).toBe(true)
  })

  test('select onChange receives option in ctx', async () => {
    const onChange = vi.fn()
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '城市',
          key: 'city',
          type: 'select',
          options: [{ label: '北京', value: 'beijing' }],
          onChange,
        },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()
    const select = wrapper.findComponent(NSelect)
    const onUpdateValue = select.props('onUpdateValue') as (
      value: string,
      option: Record<string, any>
    ) => void
    onUpdateValue('beijing', { label: '北京', value: 'beijing' })
    await nextTick()

    expect(onChange).toHaveBeenCalledTimes(1)
    const ctx = onChange.mock.calls[0][1]
    expect(ctx.option).toEqual({ label: '北京', value: 'beijing' })
    expect(ctx.data).toBeDefined()
    expect(typeof ctx.setData).toBe('function')
  })

  test('grid renders grid items with span', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 24, xGap: 16 },
      footer: false,
      columns: [
        { label: '姓名', key: 'fullName' },
        { label: '电话', key: 'tel', formItemProps: { span: 12, offset: 1 } },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const grid = wrapper.find('.n-grid')
    expect(grid.exists()).toBe(true)
    expect((grid.element as HTMLElement).style.gridTemplateColumns).toContain(
      'repeat(24'
    )

    const items = wrapper.findAll('.n-form-item')
    expect(items.length).toBe(2)
    // 未指定 span 时默认占满整行
    expect(
      (items[0].element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 24')
    // 指定 span / offset 时由 n-grid 计算布局
    const secondGridItem = items[1].element.parentElement as HTMLElement
    expect(secondGridItem.style.gridColumn).toContain('span 13')
    // 断言透传给 n-grid 的公开 span / offset 属性
    const gridItems = wrapper.findAllComponents(NFormItemGi)
    expect(gridItems[1].props('span')).toBe(12)
    expect(gridItems[1].props('offset')).toBe(1)
  })

  test('grid footer spans the whole row by default', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 24 },
      columns: [{ label: '姓名', key: 'fullName' }],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const items = wrapper.findAll('.n-form-item')
    const footerItem = items[items.length - 1]
    expect(
      (footerItem.element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 24')
    expect(wrapper.find('.np-form__footer').exists()).toBe(true)
  })

  test('grid footer ignores undefined span in formItemProps', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 24 },
      footer: { formItemProps: { span: undefined } },
      columns: [{ label: '姓名', key: 'fullName' }],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const items = wrapper.findAll('.n-form-item')
    const footerItem = items[items.length - 1]
    expect(
      (footerItem.element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 24')
  })

  test('grid wraps custom render column with grid item', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 2 },
      footer: false,
      columns: [
        { render: () => h('span', { class: 'custom-render' }, 'custom') },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const custom = wrapper.find('.custom-render')
    expect(custom.exists()).toBe(true)
    expect(
      (custom.element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 2')
  })

  test('grid hides column without leaving empty cell', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 2 },
      footer: false,
      columns: [
        { label: '姓名', key: 'fullName' },
        { label: '电话', key: 'tel', display: false },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    expect(wrapper.findAll('.n-form-item').length).toBe(1)
    // 隐藏项不产生元素节点（仅保留注释占位），也不会留下空的栅格单元
    expect(
      (wrapper.find('.n-grid').element as HTMLElement).children.length
    ).toBe(1)
  })

  test('grid form item still works with rules validation', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 24 },
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    const submitButton = wrapper
      .findAll('button')
      .find(button => button.text() === '提交')
    await submitButton?.trigger('click')
    await flushPromises()
    await nextTick()

    expect(wrapper.find('.n-form-item-feedback').text()).toContain('请输入姓名')
  })

  test('validate returns errors and does not submit', async () => {
    let ctx: FormCtx
    const onSubmit = vi.fn()
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
      ],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
      onSubmit,
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    // 校验未通过时返回失败结果与错误列表
    const result = await ctx!.validate()
    await nextTick()
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.errors.length).toBeGreaterThan(0)
    }
    expect(wrapper.find('.n-form-item-feedback').text()).toContain('请输入姓名')

    // 校验通过时返回成功结果，且不会执行 onSubmit
    ctx!.setData({ fullName: '张三' })
    await nextTick()
    await expect(ctx!.validate()).resolves.toEqual({ success: true })
    expect(onSubmit).not.toHaveBeenCalled()
  })

  test('validateFields returns result and only validates given fields', async () => {
    type FormType = {
      fullName?: string
      tel?: string
    }
    let ctx: FormCtx<FormType>
    const option: FormOption<FormType> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
        {
          label: '电话',
          key: 'tel',
          rule: { required: true, message: '请输入电话' },
        },
      ],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    // 仅校验 fullName，未填写时返回失败
    const failed = await ctx!.validateFields('fullName')
    await nextTick()
    expect(failed.success).toBe(false)
    if (!failed.success) {
      expect(failed.errors.length).toBeGreaterThan(0)
    }
    expect(wrapper.text()).toContain('请输入姓名')
    // 未指定的字段不参与校验
    expect(wrapper.text()).not.toContain('请输入电话')

    // 填写 fullName 后校验通过
    ctx!.setData({ fullName: '张三' })
    await nextTick()
    await expect(ctx!.validateFields('fullName')).resolves.toEqual({
      success: true,
    })
  })

  test('submit resolves result', async () => {
    let ctx: FormCtx
    const onSubmit = vi.fn()
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
      ],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
      onSubmit,
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    // 校验未通过时返回失败结果，且不执行 onSubmit
    const failed = await ctx!.submit()
    await nextTick()
    expect(failed.success).toBe(false)
    if (!failed.success) {
      expect(failed.errors.length).toBeGreaterThan(0)
    }
    expect(onSubmit).not.toHaveBeenCalled()
    expect(wrapper.find('.n-form-item-feedback').text()).toContain('请输入姓名')

    // 校验通过时返回成功结果，并执行 onSubmit
    ctx!.setData({ fullName: '张三' })
    await nextTick()
    await expect(ctx!.submit()).resolves.toEqual({ success: true })
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  test('submit resolves failure when onSubmit throws', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
      onSubmit: () => {
        throw new Error('提交失败啦')
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()
    await nextTick()

    // onSubmit 异常不产生校验错误，错误信息通过底部反馈展示
    await expect(ctx!.submit()).resolves.toEqual({ success: false, errors: [] })
    await nextTick()
    expect(wrapper.find('.n-form-item-feedback').text()).toContain('提交失败啦')
  })

  test('instance submit and validateFields resolve result', async () => {
    const formRef = ref<FormInst>()
    const onSubmit = vi.fn()
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
      ],
      onSubmit,
    }
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => <NpForm ref={formRef} option={option} />
        },
      })
    )
    await flushPromises()
    await nextTick()

    // 实例方法校验未通过时返回失败结果，不会 reject
    const submitResult = await formRef.value!.submit()
    expect(submitResult.success).toBe(false)
    if (!submitResult.success) {
      expect(submitResult.errors.length).toBeGreaterThan(0)
    }
    expect(onSubmit).not.toHaveBeenCalled()

    const validateResult = await formRef.value!.validateFields('fullName')
    expect(validateResult.success).toBe(false)
    if (!validateResult.success) {
      expect(validateResult.errors.length).toBeGreaterThan(0)
    }

    // 填写后实例方法返回成功结果
    await wrapper.find('input').setValue('张三')
    await nextTick()
    await expect(formRef.value!.validateFields('fullName')).resolves.toEqual({
      success: true,
    })
    await expect(formRef.value!.submit()).resolves.toEqual({ success: true })
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  test('renders grid layout by default', async () => {
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const grid = wrapper.find('.n-grid')
    expect(grid.exists()).toBe(true)
    expect((grid.element as HTMLElement).style.gridTemplateColumns).toContain(
      'repeat(24'
    )
    // 未配置 grid 时默认 24 列，表单项占满整行
    const item = wrapper.find('.n-form-item')
    expect(
      (item.element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 24')
  })

  test('formItemProps.span works without grid config', async () => {
    const option: FormOption<Record<string, any>> = {
      footer: false,
      columns: [
        { label: '姓名', key: 'fullName', formItemProps: { span: 12 } },
        { label: '电话', key: 'tel', formItemProps: { span: 12 } },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const items = wrapper.findAll('.n-form-item')
    expect(
      (items[0].element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 12')
    expect(
      (items[1].element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 12')
  })

  test('itemResponsive is enabled by default', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 24 },
      footer: false,
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          formItemProps: { span: '24 400:12' },
        },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    expect(wrapper.findComponent(NGrid).props('itemResponsive')).toBe(true)
    // 响应式 span 无需额外配置即可生效（窄容器降级为默认值）
    const item = wrapper.find('.n-form-item')
    expect(
      (item.element.parentElement as HTMLElement).style.gridColumn
    ).toContain('span 24')
  })

  test('itemResponsive can be disabled explicitly', async () => {
    const option: FormOption<Record<string, any>> = {
      grid: { cols: 24, itemResponsive: false },
      footer: false,
      columns: [{ label: '姓名', key: 'fullName' }],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    expect(wrapper.findComponent(NGrid).props('itemResponsive')).toBe(false)
  })

  test('restoreValidation clears the validation feedback', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
      ],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await flushPromises()

    // 校验失败后展示反馈
    const result = await ctx!.validate()
    await nextTick()
    expect(result.success).toBe(false)
    expect(wrapper.find('.n-form-item-feedback').exists()).toBe(true)

    // 清除校验状态后反馈消失
    ctx!.restoreValidation()
    await nextTick()
    expect(wrapper.find('.n-form-item-feedback').exists()).toBe(false)
  })

  test('validate fails when the form is not mounted', async () => {
    let validateResult: Promise<FormValidateResult> | undefined
    let validateFieldsResult: Promise<FormValidateResult> | undefined
    let captured = false
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '姓名',
          key: 'fullName',
          rule: { required: true, message: '请输入姓名' },
        },
      ],
      footer: {
        // 首次渲染时 NForm 尚未挂载，此时调用校验应直接返回失败
        prefixRender: (_data, formCtx) => {
          if (!captured) {
            captured = true
            validateResult = formCtx.validate()
            validateFieldsResult = formCtx.validateFields('fullName')
          }
          return h('span')
        },
      },
    }
    mount(NpForm, { props: { option } })

    expect(await validateResult).toEqual({ success: false, errors: [] })
    expect(await validateFieldsResult).toEqual({ success: false, errors: [] })
  })

  test('setData updates data in place and keeps data reference stable', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    mount(NpForm, { props: { option } })
    await nextTick()

    const before = ctx!.data
    ctx!.setData({ fullName: '张三' })
    // 引用不变，`<NForm model>` 无需等待重渲染即可被同步校验读取
    expect(ctx!.data).toBe(before)
    expect(ctx!.data).toEqual({ fullName: '张三' })

    // 仍为完全覆盖：旧字段会被删除
    ctx!.setData({ tel: '123' })
    expect(ctx!.data).toBe(before)
    expect(ctx!.data).toEqual({ tel: '123' })
  })

  test('custom type field updating via setData does not trigger stale validation', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      footer: false,
      columns: [
        {
          label: '城市',
          key: 'city',
          type: (data, fieldCtx) => {
            ctx = fieldCtx
            return h(NInput, {
              value: data.city,
              onUpdateValue: (value: string) =>
                fieldCtx.setData({ ...data, city: value }),
            })
          },
          rule: { required: true, message: '请输入城市', trigger: ['input'] },
        },
      ],
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    // naive-ui 在 onUpdateValue 后同步校验，要求 setData 后 NForm 的 model 同步可读
    ctx!.setData({ ...ctx!.data, city: 'beijing' })
    expect(wrapper.findComponent(NForm).props('model')).toEqual({
      city: 'beijing',
    })
    await nextTick()

    // 输入时 setData 后同步校验，不应误报
    await wrapper.find('input').setValue('shanghai')
    await nextTick()
    expect(wrapper.find('.n-form-item-feedback').exists()).toBe(false)
    expect(wrapper.findComponent(NInput).props('value')).toBe('shanghai')
  })

  test('builtin date field treats undefined and null as cleared', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [
        {
          label: '到期日期',
          key: 'expireAt',
          type: 'date',
          props: { valueFormat: 'yyyy-MM-dd' },
        },
      ],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()
    const datePicker = wrapper.findComponent(NDatePicker)
    const updateFormattedValue = datePicker.props('onUpdateFormattedValue') as (
      v: string
    ) => void
    const getInputValue = () =>
      (datePicker.find('input').element as HTMLInputElement).value

    // 未设置时也传受控空值 null，避免 naive-ui 视为非受控
    expect(datePicker.props('formattedValue')).toBe(null)

    // 选择日期
    updateFormattedValue('2026-12-31')
    await nextTick()
    expect(datePicker.props('formattedValue')).toBe('2026-12-31')
    expect(getInputValue()).toBe('2026-12-31')

    // 删除字段（undefined）同样清空显示
    ctx!.setData({})
    await nextTick()
    expect(datePicker.props('formattedValue')).toBe(null)
    expect(getInputValue()).toBe('')

    // 显式 null 同样清空显示
    updateFormattedValue('2026-12-31')
    await nextTick()
    ctx!.setData({ expireAt: null })
    await nextTick()
    expect(datePicker.props('formattedValue')).toBe(null)
    expect(getInputValue()).toBe('')
  })

  test('blur on empty input does not write null into form data', async () => {
    let ctx: FormCtx
    const option: FormOption<Record<string, any>> = {
      columns: [{ label: '姓名', key: 'fullName' }],
      footer: {
        prefixRender: (_data, formCtx) => {
          ctx = formCtx
          return h('span')
        },
      },
    }
    const wrapper = mount(NpForm, { props: { option } })
    await nextTick()

    const input = wrapper.find('input')
    await input.trigger('focus')
    await input.trigger('blur')
    await nextTick()

    expect('fullName' in ctx!.data).toBe(false)
    expect(ctx!.data).toEqual({})
  })
})
