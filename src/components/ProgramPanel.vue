<template>
  <div class="program-panel">
    <div
      v-for="r in schedule"
      :key="r.round"
      class="program-round"
    >
      <div class="round-header">
        <span class="round-number">{{ r.round }}. Round</span>
        <span class="round-length">{{ r.length }} m</span>
      </div>

      <table class="table">
        <thead>
          <tr>
            <th>Entries</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="id in r.entries" :key="id">
            <td>
              <span class="horse-item">
                <span
                  class="color-dot"
                  :style="{ background: horses[id]?.color }"
                ></span>
                {{ horses[id]?.name || '#' + id }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  schedule: { type: Array, required: true },
  horses: { type: Object, required: true },
});
</script>
