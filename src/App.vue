<template>
  <div id="app">
    <h1>Weather App</h1>

    <!-- Search -->
    <div class="search-container">
      <input
        v-model="city"
        @keyup.enter="fetchWeather"
        placeholder="Search a city..."
      />
      <button @click="fetchWeather">Search</button>
    </div>

    <!-- Error -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <!-- Cards -->
    <div class="cards" v-if="dailyWeather.length && !errorMessage">
      <WeatherCard
        v-for="(day, i) in dailyWeather"
        :key="i"
        :data="day"
      />
    </div>

    <!-- Chart -->
    <div v-if="dailyWeather.length && !errorMessage" style="margin-top: 30px;">
      <WeatherChart
        :labels="chartLabels"
        :temps="temperatureData"
        :rain="rainData"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { getForecast } from "./services/WeatherService";
import WeatherCard from "./components/WeatherCard.vue";
import WeatherChart from "./components/WeatherChart.vue";

const city = ref("Raleigh");
const errorMessage = ref("");

const dailyWeather = ref([]);
const chartLabels = ref([]);
const temperatureData = ref([]);
const rainData = ref([]);

/* BACKGROUND FUNCTION – ONLY TWO (cloudy/day + night) */
function updateBackground(description) {
  document.body.className = "";

  const desc = description.toLowerCase();

  const isNight =
    desc.includes("night") ||
    desc.includes("moon") ||
    desc.includes("evening") ||
    desc.includes("00:") ||
    desc.includes("03:");

  if (isNight) {
    document.body.classList.add("night");
  } else {
    document.body.classList.add("cloudy");
  }
}

/* PROCESS API DATA */
function processData(data) {
  const filtered = data.list.filter((_, i) => i % 8 === 0).slice(0, 5);

  dailyWeather.value = filtered.map(item => ({
    date: item.dt_txt.split(" ")[0],
    temp: Math.round(item.main.temp),
    rain: item.rain?.["3h"] || 0,
    description: item.weather[0].description,
    icon: item.weather[0].icon
  }));

  chartLabels.value = dailyWeather.value.map(d => d.date);
  temperatureData.value = dailyWeather.value.map(d => d.temp);
  rainData.value = dailyWeather.value.map(d => d.rain);

  updateBackground(dailyWeather.value[0].description);
}

/* FETCH FUNCTION */
async function fetchWeather() {
  try {
    errorMessage.value = "";
    const data = await getForecast(city.value);
    processData(data);
  } catch (err) {
    errorMessage.value = "City not found.";
    dailyWeather.value = [];
    document.body.className = "";
  }
}

fetchWeather();
</script>

<style scoped>
.error {
  color: red;
  text-align: center;
  margin-top: 10px;
  font-weight: bold;
}
</style>
