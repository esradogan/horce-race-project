<template>
  <div class="results-panel">
    <div v-if="results.length === 0" class="small">No results yet.</div>

    <div v-for="res in results" :key="res.round" class="result-round">
      <div class="round-header">
        <span class="round-number">{{ res.round }}. Round</span>
        <span class="round-length">{{ res.length }} m</span>
      </div>

      <table class="table">
        <thead>
          <tr>
            <th style="width: 60px;">Pos</th>
            <th>Horse</th>
            <th style="width: 90px;">Time (s)</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(s, idx) in res.standings" :key="s.id">
            <td>{{ idx + 1 }}</td>
            <td>
              <span class="horse-item">
                <span
                  class="color-dot"
                  :style="{ background: horses[s.id]?.color }"
                ></span>
                {{ horses[s.id]?.name }}
              </span>
            </td>
            <td>{{ s.time.toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  results: { type: Array, required: true },
  horses: { type: Object, required: true },
});
</script>
