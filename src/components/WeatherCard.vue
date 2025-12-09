<template>
  <div class="card">
    <h3>{{ data.date }}</h3>

    <img :src="`https://openweathermap.org/img/wn/${data.icon}@2x.png`" />

    <p class="desc">{{ data.description }}</p>
    <p><strong>{{ data.temp }}°F</strong></p>
    <p>Rain: {{ data.rain }} mm</p>
  </div>
</template>

<script setup>
defineProps({
  data: Object
});
</script>

<style scoped>
.desc {
  text-transform: capitalize;
}
</style>

