import type { ActionContext } from 'vuex';
import type { State, RaceResult, Horse } from '@/types/race';
import { COLORS, randomInt, pickN, ROUND_LENGTHS } from './utils';

export const actions = {
  generateHorses({ commit }: ActionContext<State, State>) {
    const names = [
      'Ada Lovelace',
      'Grace Hopper',
      'Margaret Hamilton',
      'Katherine Johnson',
      'Joan Clarke',
      'Hedy Lamarr',
      'Radia Perlman',
      'Barbara Liskov',
      'Karen Spärck Jones',
      'Frances Allen',
      'Anita Borg',
      'Shafi Goldwasser',
      'Fei-Fei Li',
      'Marissa Mayer',
      'Ruth Teitelbaum',
      'Betty Snyder',
      'Jean Bartik',
      'Mary Keller',
      'Adele Goldberg',
      'Susan Kare',
    ];

    const horses = names.map((name, i) => ({
      id: i + 1,
      name,
      color: COLORS[i],
      condition: randomInt(1, 100),
    }));

    commit('setHorses', horses);
  },

  generateSchedule({ state, commit }: ActionContext<State, State>) {
    if (state.horses.length === 0) throw new Error('Generate horses first');

    const schedule = ROUND_LENGTHS.map((length, idx) => {
      const entries = pickN(
        state.horses.map((h: Horse) => h.id),
        10
      );
      console.log('Entries', entries);
      return { round: idx + 1, length, entries };
    });

    commit('setSchedule', schedule);
    commit('resetRace');
  },

  startRace({ state, commit }: ActionContext<State, State>) {
    if (state.schedule.length !== 6) throw new Error('Schedule not ready');
    commit('start');
  },

  recordRound({ commit }: ActionContext<State, State>, payload: RaceResult) {
    commit('pushResult', payload);
  },

  advanceOrFinish({ state, commit }: ActionContext<State, State>) {
    if (state.currentRoundIndex < state.schedule.length - 1) {
      commit('nextRound');
      commit('start');
    } else {
      commit('finish');
    }
  },
};
