import type { State } from '@/types/race'

export const state = (): State => ({
  horses: [],
  schedule: [],
  currentRoundIndex: -1,
  running: false,
  paused: false,
  results: []
})
