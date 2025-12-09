<template>
  <div class="card">
    <h3>{{ data.date }}</h3>
    <img :src="iconUrl" alt="weather icon" />
    <p class="desc">{{ data.description }}</p>
    <p>Temp: {{ data.temp }}°F</p>
    <p>Rain: {{ data.rain }} mm</p>
  </div>
</template>

<script setup>
const props = defineProps({
  data: Object
});

const iconUrl = `https://openweathermap.org/img/wn/${props.data.icon}@2x.png`;
</script>

