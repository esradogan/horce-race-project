export interface Horse {
  id: number
  name: string
  color: string
  condition: number
}

export interface RaceResult {
  round: number
  length: number
  standings: { id: number; name: string; time: number }[]
}

export interface Schedule {
  round: number
  length: number
  entries: number[]
}

export interface State {
  horses: Horse[]
  schedule: Schedule[]
  currentRoundIndex: number
  running: boolean
  paused: boolean
  results: RaceResult[]
}
