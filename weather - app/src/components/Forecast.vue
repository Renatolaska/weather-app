<template>
  <div v-if="forecast.length">
    <h2>3-Day Forecast</h2>
    <div style="display:flex; gap:20px;">
      <div v-for="day in forecast" :key="day.date">
        <p>{{ day.date }}</p>
        <img :src="day.day.condition.icon" alt="icon" />
        <p>{{ day.day.avgtemp_f }}°F</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["forecast"]
}
</script>
