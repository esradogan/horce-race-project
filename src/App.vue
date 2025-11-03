<template>
  <div class="app-shell">
    <header class="header">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span style="font-weight: 800;">🏇 Horse Racing</span>
        <span class="small">Vue 3 + Vuex</span>
      </div>
      <div class="controls">
        <button class="button" @click="onGenerateHorses">
          Generate Horses
        </button>
        <button
          class="button"
          @click="onGenerateSchedule"
          :disabled="horses.length === 0"
        >
          Generate Program
        </button>
        <button class="button brand" @click="onStart" :disabled="!isReady">
          Start
        </button>
        <button class="button" @click="onPause" :disabled="!running">
          Pause
        </button>
        <button class="button" @click="onResume" :disabled="!paused">
          Resume
        </button>
      </div>
    </header>

    <section class="left panel">
      <div class="section-title">Horse List (1–20)</div>
      <div class="content">
        <HorseList :horses="horses" />
      </div>
    </section>

    <section class="main panel" style="padding: 16px;">
      <div
        style="
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-width: 900px;
          width: 100%;
        "
      >
        <div class="kv">
          <div class="small">Round</div>
          <div>{{ currentRound ? currentRound.round : '-' }}/6</div>
          <div class="small">Length</div>
          <div>{{ currentRound ? currentRound.length : '-' }} m</div>
          <div class="small">State</div>
          <div>{{ stateLabel }}</div>
        </div>
        <RaceTrack
          v-if="currentRound"
          :round="currentRound"
          :horses="horsesMap"
          :running="running && !paused"
          @finished="onRoundFinished"
        />
        <div
          v-else
          style="
            display: flex;
            justify-content: center;
            align-items: center;
            flex: 1;
            color: #9ca3af;
          "
        >
          Generate program and start to see the race.
        </div>
      </div>
    </section>

    <section class="right">
      <div class="program-results-wrapper full-height">
        <article class="panel">
          <div class="section-title">Program</div>
          <div class="content scrollable">
            <ProgramPanel :schedule="schedule" :horses="horsesMap" />
          </div>
        </article>

        <article class="panel">
          <div class="section-title">Results</div>
          <div class="content scrollable">
            <ResultsPanel :results="results" :horses="horsesMap" />
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import HorseList from './components/HorseList.vue';
import RaceTrack from './components/RaceTrack.vue';
import ProgramPanel from './components/ProgramPanel.vue';
import type { Horse, RaceResult, State } from './types/race';
import ResultsPanel from './components/ResultsPanel.vue';

const store = useStore<State>();

const horses = computed(() => store.state.horses);
const schedule = computed(() => store.state.schedule);
const currentRound = computed(() => store.getters.currentRound);
const running = computed(() => store.state.running);
const paused = computed(() => store.state.paused);
const results = computed(() => store.state.results);
const isReady = computed(() => store.getters.isReady);

const horsesMap = computed(() => {
  const map: Record<number, Horse> = {};
  for (const h of horses.value) map[h.id] = h;
  return map;
});
const stateLabel = computed(() => {
  if (running.value && !paused.value) return 'Running';
  if (paused.value) return 'Paused';
  if (results.value.length === 6) return 'Finished';
  return 'Idle';
});

function onGenerateHorses() {
  store.dispatch('generateHorses');
}
function onGenerateSchedule() {
  store.dispatch('generateSchedule');
}
function onStart() {
  store.dispatch('startRace');
}
function onPause() {
  store.commit('pause');
}
function onResume() {
  store.commit('resume');
}

function onRoundFinished(payload: RaceResult) {
  store.dispatch('recordRound', payload);
  store.dispatch('advanceOrFinish');
}
</script>
