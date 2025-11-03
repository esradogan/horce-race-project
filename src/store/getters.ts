import type { State } from '@/types/race'
import { ROUND_LENGTHS } from './utils'

export const getters = {
  roundLengths: () => ROUND_LENGTHS,
  currentRound: (state: State) => state.schedule[state.currentRoundIndex] || null,
  isReady: (state: State) => state.horses.length > 0 && state.schedule.length === 6,
}
