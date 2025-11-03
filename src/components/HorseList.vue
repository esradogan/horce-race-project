<template>
  <div>
    <table class="table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Condition</th>
          <th>Color</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="h in horses" :key="h.id">
          <td>{{ h.id }}</td>
          <td>{{ h.name }}</td>
          <td>{{ h.condition }}</td>
          <td>
            <span
              :style="{
                background: h.color,
                display: 'inline-block',
                width: '16px',
                height: '16px',
                borderRadius: '4px',
                border: '1px solid #ddd',
              }"
            ></span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({ horses: { type: Array, required: true } });
</script>
