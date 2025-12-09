<template>
  <canvas ref="chartEl"></canvas>
</template>

<script setup>
import { ref, onMounted, watch } from "vue";
import Chart from "chart.js/auto";

const props = defineProps({
  labels: Array,
  temps: Array,
  rain: Array
});

const chartEl = ref(null);
let chart;

const createChart = () => {
  if (chart) chart.destroy();

  chart = new Chart(chartEl.value, {
    type: "line",
    data: {
      labels: props.labels,
      datasets: [
        {
          label: "Temperature (°F)",
          data: props.temps,
          borderWidth: 2,
        },
        {
          label: "Rain (mm)",
          data: props.rain,
          borderWidth: 2,
        }
      ]
    }
  });
};

onMounted(createChart);
watch(props, createChart);
</script>
