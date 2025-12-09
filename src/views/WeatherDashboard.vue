<template>
  <div id="app">
    <h1>Weather App</h1>

    <div class="search-container">
      <input
        v-model="city"
        @keyup.enter="fetchWeather"
        placeholder="Type a city and press Enter"
      />
      <button @click="fetchWeather">Search</button>
    </div>

    <!-- error -->
    <p v-if="errorMessage" class="error">{{ errorMessage }}</p>

    <!-- weathercard -->
    <div class="cards" v-if="dailyWeather.length && !errorMessage">
      <WeatherCard
        v-for="(day, index) in dailyWeather"
        :key="index"
        :data="day"
      />
    </div>

    <!-- thechart -->
    <div style="margin-top: 30px;" v-if="!errorMessage && dailyWeather.length">
      <WeatherChart
        :labels="chartLabels"
        :temps="temperatureData"
        :rain="rainData"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getForecast } from "../services/WeatherService";
import WeatherCard from "../components/WeatherCard.vue";
import WeatherChart from "../components/WeatherChart.vue";

const city = ref("Raleigh");
const errorMessage = ref("");

const dailyWeather = ref([]);
const chartLabels = ref([]);
const temperatureData = ref([]);
const rainData = ref([]);

// ----- weatherbackground -----
const updateBackground = (description) => {
  const body = document.body;
  body.className = "";

  const d = description.toLowerCase();

  if (d.includes("clear")) body.classList.add("sunny");
  else if (d.includes("cloud")) body.classList.add("cloudy");
  else if (d.includes("rain") || d.includes("drizzle")) body.classList.add("rainy");
  else if (d.includes("snow")) body.classList.add("snowy");
  else if (d.includes("storm") || d.includes("thunder")) body.classList.add("stormy");
  else body.classList.add("cloudy");
};

const processData = (data) => {
  const filtered = data.list.filter((_, i) => i % 8 === 0).slice(0, 5);

  dailyWeather.value = filtered.map((item) => ({
    date: item.dt_txt.split(" ")[0],
    temp: Math.round(item.main.temp),
    rain: item.rain?.["3h"] || 0,
    description: item.weather[0].description,
    icon: item.weather[0].icon,
  }));

  chartLabels.value = dailyWeather.value.map(d => d.date);
  temperatureData.value = dailyWeather.value.map(d => d.temp);
  rainData.value = dailyWeather.value.map(d => d.rain);

  updateBackground(dailyWeather.value[0].description);
};

const fetchWeather = async () => {
  try {
    errorMessage.value = "";
    const data = await getForecast(city.value);

    processData(data);
  } catch (err) {
  
    errorMessage.value = err.message;

    
    dailyWeather.value = [];
    chartLabels.value = [];
    temperatureData.value = [];
    rainData.value = [];

    
    document.body.className = "";
  }
};

onMounted(fetchWeather);
</script>

<style scoped>
.error {
  color: red;
  text-align: center;
  margin-top: 10px;
  font-weight: bold;
}
</style>
