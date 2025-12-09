<template>
  <canvas ref="chartRef"></canvas>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

const props = defineProps({
  labels: Array,
  temps: Array,
  rain: Array
});

const chartRef = ref(null);

onMounted(() => {
  new Chart(chartRef.value, {
    type: "line",
    data: {
      labels: props.labels,
      datasets: [
        {
          label: "Temperature",
          data: props.temps,
          borderColor: "#ffffff",
          backgroundColor: "rgba(255,255,255,0.3)",
          fill: true,
          tension: 0.3
        },
        {
          label: "Rain",
          data: props.rain,
          borderColor: "rgba(255,255,255,0.7)",
          backgroundColor: "rgba(255,255,255,0.2)",
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "white"   
          }
        },
        tooltip: {
          titleColor: "white", 
          bodyColor: "white", 
          backgroundColor: "rgba(0,0,0,0.7)"
        }
      },
      scales: {
        x: {
          ticks: {
            color: "white"  
          },
          grid: {
            color: "rgba(255,255,255,0.2)"
          }
        },
        y: {
          ticks: {
            color: "white"  
          },
          grid: {
            color: "rgba(255,255,255,0.2)"
          }
        }
      }
    }
  });
});
</script>

