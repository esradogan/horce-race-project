import { createStore } from 'vuex'
import { state } from './state'
import { getters } from './getters'
import { mutations } from './mutations'
import { actions } from './actions'
import type { State } from '@/types/race'

export default createStore<State>({
  state,
  getters,
  mutations,
  actions,
})
