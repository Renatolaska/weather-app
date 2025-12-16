<template>
  <div class="app" :style="backgroundStyle">
    <h1>Weather App - Wendell, NC</h1>

    <div v-if="error" class="error">
      {{ error }}
    </div>

    <div v-else-if="weather">
      <WeatherDisplay :weather="weather" />
      <Forecast :forecast="forecast" />
      <WeatherChart :forecast="forecast" />
    </div>

    <div v-else>
      <p>Loading weather data...</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import WeatherService from './services/WeatherService.js'
import WeatherDisplay from './components/WeatherDisplay.vue'
import Forecast from './components/Forecast.vue'
import WeatherChart from './components/WeatherChart.vue'

export default {
  components: { WeatherDisplay, Forecast, WeatherChart },
  setup() {
    const weather = ref(null)
    const forecast = ref([])
    const error = ref("")

    const loadWeather = async () => {
      const data = await WeatherService.getWeather()
      if (!data) {
        error.value = "Unable to load weather data. Please try again later."
        return
      }
      weather.value = data.current
      forecast.value = data.forecast.forecastday
    }

    onMounted(loadWeather)

    const backgroundStyle = computed(() => {
      if (!weather.value) return {}
      const condition = weather.value.condition.text.toLowerCase()
      if (condition.includes("rain") || condition.includes("cloud"))
        return { backgroundImage: "url('./assets/rainy.jpg')" }
      else
        return { backgroundImage: "url('./assets/sunny.jpg')" }
    })

    return { weather, forecast, error, backgroundStyle }
  }
}
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.app {
  max-width: 800px;
  margin: auto;
  padding: 20px;
  border-radius: 10px;
  min-height: 100vh;
  color: white;
  background-size: cover;
  background-position: center;
}

.error {
  color: red;
  font-weight: bold;
}
</style>
