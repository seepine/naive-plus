import { nextTick } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import { describe, test, expect, vi } from 'vitest'
import { NButton } from 'naive-ui'
import type { ButtonProps } from 'naive-ui'
import { NpButton } from '../index'

describe('NpButton', () => {
  test('render', async () => {
    const wrapper = mount(NpButton)
    await nextTick()
    expect(wrapper.html()).include('np-button')
  })

  test('异步 click 拒绝时消费错误，不产生未处理拒绝', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(NpButton, {
      props: {
        click: async () => {
          throw new Error('boom')
        },
      },
    })
    await nextTick()
    await wrapper.find('button').trigger('click')
    await flushPromises()
    expect(errorSpy).toHaveBeenCalled()
    errorSpy.mockRestore()
  })

  test('默认主题自动附加 secondary', async () => {
    const wrapper = mount(NpButton)
    await nextTick()
    expect(wrapper.findComponent(NButton).props('secondary')).toBe(true)
  })

  test('非默认主题不附加 secondary', async () => {
    const wrapper = mount(NpButton, { props: { type: 'primary' } })
    await nextTick()
    expect(wrapper.findComponent(NButton).props('secondary')).toBe(false)
  })

  test('使用 text/dashed/ghost/tertiary/quaternary 时不再附加 secondary', async () => {
    const cases: ButtonProps[] = [
      { text: true },
      { dashed: true },
      { ghost: true },
      { tertiary: true },
      { quaternary: true },
    ]
    for (const props of cases) {
      const wrapper = mount(NpButton, { props: { props } })
      await nextTick()
      const button = wrapper.findComponent(NButton)
      expect(button.props('secondary')).toBe(false)
      Object.entries(props).forEach(([key, value]) => {
        expect(button.props(key as keyof ButtonProps)).toBe(value)
      })
    }
  })

  test('显式开启 secondary 时保留', async () => {
    const wrapper = mount(NpButton, { props: { props: { secondary: true } } })
    await nextTick()
    expect(wrapper.findComponent(NButton).props('secondary')).toBe(true)
  })
})
