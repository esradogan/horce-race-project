import { mount } from '@vue/test-utils';
import ResultsPanel from '@/components/ResultsPanel.vue';
import type { Horse, RaceResult } from '@/types/race';

const horses: Record<number, Horse> = {
  1: { id: 1, name: 'Ada Lovelace', color: '#ef4444', condition: 99 },
  2: { id: 2, name: 'Grace Hopper', color: '#3b82f6', condition: 19 },
};

const results: RaceResult[] = [
  {
    round: 1,
    length: 1200,
    standings: [
      { id: 1, name: 'Ada Lovelace', time: 10.2 },
      { id: 2, name: 'Grace Hopper', time: 11.4 },
    ],
  },
];

describe('ResultsPanel.vue', () => {
  it('renders standings with positions and times', () => {
    const wrapper = mount(ResultsPanel, {
      props: { results, horses },
    });

    expect(wrapper.text()).toContain('1. Round');
    expect(wrapper.text()).toContain('Ada Lovelace');
    expect(wrapper.text()).toContain('Grace Hopper');
    expect(wrapper.text()).toContain('11.4');
  });
});
