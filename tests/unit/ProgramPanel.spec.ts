import { mount } from '@vue/test-utils'
import ProgramPanel from '@/components/ProgramPanel.vue'
import type { Horse } from '@/types/race'

const horses: Record<number, Horse> = {
  1: { id: 1, name: 'Ada Lovelace', color: '#ef4444', condition: 99 },
  2: { id: 2, name: 'Grace Hopper', color: '#3b82f6', condition: 19 },
}

const schedule = [{ round: 1, length: 1200, entries: [1, 2] }]

describe('ProgramPanel.vue', () => {
  it('renders round info and horse names correctly', () => {
    const wrapper = mount(ProgramPanel, {
      props: { schedule, horses },
    })

    expect(wrapper.text()).contain('1. Round')
    expect(wrapper.text()).contain('Ada Lovelace')
    expect(wrapper.text()).contain('Grace Hopper')
  })
})
