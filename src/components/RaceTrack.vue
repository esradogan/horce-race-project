<template>
  <div>
    <div class="track" ref="trackEl">
      <div v-for="(id, laneIdx) in round.entries" :key="id" class="lane">
        <div class="horse" :style="horseStyle(id)">
          <span class="horse-icon">🐎</span>
        </div>
      </div>
    </div>
    <div
      style="margin-top: 10px; display: flex; gap: 12px; align-items: center;"
    >
      <span class="small">Animating {{ running ? 'Yes' : 'No' }}</span>
      <span class="small">Length: {{ round.length }} m</span>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, reactive, ref, watch } from 'vue';

const props = defineProps({
  round: { type: Object, required: true },
  horses: { type: Object, required: true },
  running: { type: Boolean, default: false },
});
const emit = defineEmits(['finished']);

const state = reactive({
  progress: {},
  finished: [],
  startedAt: 0,
});
const trackEl = ref(null);
let raf = null;

function reset() {
  state.progress = {};
  state.finished = [];
  for (const id of props.round.entries) state.progress[id] = 0;
  state.startedAt = performance.now();
}

function laneWidth() {
  const el = trackEl.value;
  return el ? el.clientWidth - 60 : 600;
}

function tick(ts) {
  const elapsed = (ts - state.startedAt) / 1000.0;
  const L = props.round.length;

  for (const id of props.round.entries) {
    if (state.finished.find((f) => f.id === id)) continue;

    const cond = props.horses[id]?.condition || 50;
    const base = 15 + (cond - 50) * 0.08;
    const noise = Math.sin((elapsed + id) * 2.5) + Math.random() * 2 - 1;

    const speed = Math.max(8, base + noise);

    const dist = speed * elapsed;
    const prog = Math.min(1, dist / L);
    state.progress[id] = Math.max(state.progress[id], prog);

    if (prog >= 1) {
      state.finished.push({ id, time: elapsed });
    }
  }

  if (state.finished.length === props.round.entries.length) {
    cancelAnimationFrame(raf);
    raf = null;
    emit('finished', {
      round: props.round.round,
      length: props.round.length,
      standings: [...state.finished].sort((a, b) => a.time - b.time),
    });
    return;
  }
  raf = requestAnimationFrame(tick);
}

watch(
  () => props.round,
  () => {
    cancelAnimationFrame(raf);
    raf = null;
    reset();
    if (props.running) raf = requestAnimationFrame(tick);
  },
  { immediate: true }
);

watch(
  () => props.running,
  (val) => {
    if (val) {
      state.startedAt =
        performance.now() -
        ((Math.max(...Object.values(state.progress)) * props.round.length) /
          18) *
          1000;
      if (!raf) raf = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(raf);
      raf = null;
    }
  }
);

onMounted(() => reset());
onBeforeUnmount(() => cancelAnimationFrame(raf));

function horseStyle(id) {
  const p = state.progress[id] ?? 0;
  const leftPx = Math.max(0, Math.min(1, p)) * laneWidth();
  return {
    left: leftPx + 'px',
    borderColor: props.horses[id]?.color,
  };
}
</script>
