<template>
  <div v-if="forecast.length">
    <h2>Temperature / Rain Chart</h2>
    <select v-model="chartType">
      <option value="line">Line</option>
      <option value="bar">Bar</option>
    </select>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script>
import { onMounted, watch, ref } from 'vue'
import Chart from 'chart.js/auto'

export default {
  props: ["forecast"],
  setup(props){
    const canvas = ref(null)
    const chartType = ref('line')
    let chartInstance = null

    const renderChart = () => {
      if(chartInstance) chartInstance.destroy()
      chartInstance = new Chart(canvas.value, {
        type: chartType.value,
        data: {
          labels: props.forecast.map(d => d.date),
          datasets: [
            {
              label: 'Temperature (°F)',
              data: props.forecast.map(d => d.day.avgtemp_f),
              borderColor: 'red',
              backgroundColor: 'rgba(255,0,0,0.2)'
            },
            {
              label: 'Rainfall (in)',
              data: props.forecast.map(d => d.day.totalprecip_in),
              borderColor: 'blue',
              backgroundColor: 'rgba(0,0,255,0.2)'
            }
          ]
        },
        options: { responsive: true }
      })
    }

    onMounted(() => renderChart())
    watch([chartType, () => props.forecast], renderChart)

    return { canvas, chartType }
  }
}
</script>
