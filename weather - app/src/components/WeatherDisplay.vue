<template>
  <div v-if="weather">
    <h2>Today's Weather</h2>
    <p>Temperature: {{ weather.temp_f }}°F</p>
    <p>Condition: {{ weather.condition.text }}</p>
    <p>Humidity: {{ weather.humidity }}%</p>
    <p>Wind: {{ weather.wind_mph }} mph</p>
  </div>
</template>

<script>
export default {
  props: ["weather"]
}
</script>
