import type { State, Horse, Schedule, RaceResult } from '@/types/race'

export const mutations = {
  setHorses(state: State, horses: Horse[]) {
    state.horses = horses
  },
  setSchedule(state: State, schedule: Schedule[]) {
    state.schedule = schedule
  },
  resetRace(state: State) {
    state.currentRoundIndex = -1
    state.running = false
    state.paused = false
    state.results = []
  },
  start(state: State) {
    state.running = true
    state.paused = false
    if (state.currentRoundIndex < 0) state.currentRoundIndex = 0
  },
  pause(state: State) {
    state.paused = true
    state.running = false
  },
  resume(state: State) {
    state.paused = false
    state.running = true
  },
  nextRound(state: State) {
    state.currentRoundIndex++
  },
  pushResult(state: State, payload: RaceResult) {
    state.results.push(payload)
  },
  finish(state: State) {
    state.running = false
    state.paused = false
  },
}
