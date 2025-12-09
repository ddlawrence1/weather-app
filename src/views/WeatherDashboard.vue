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

import cloudyImg from "@/assets/cloudy.png";
import nightImg from "@/assets/night.png";

const city = ref("Raleigh");
const errorMessage = ref("");

const dailyWeather = ref([]);
const chartLabels = ref([]);
const temperatureData = ref([]);
const rainData = ref([]);

// ----- background update -----
const updateBackground = (isError = false) => {
  const body = document.body;
  body.className = "";
  body.style.backgroundSize = "cover";
  body.style.backgroundPosition = "center";
  body.style.backgroundRepeat = "no-repeat";

  if (isError) {
    body.style.backgroundImage = `url(${nightImg})`;
  } else {
    body.style.backgroundImage = `url(${cloudyImg})`;
  }
};

// ----- process weather data -----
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
};

// ----- fetch weather -----
const fetchWeather = async () => {
  try {
    errorMessage.value = "";
    const data = await getForecast(city.value);

    processData(data);

    // valid input cloudy
    updateBackground(false);
  } catch (err) {
    errorMessage.value = err.message;

    dailyWeather.value = [];
    chartLabels.value = [];
    temperatureData.value = [];
    rainData.value = [];

    // invalid input night
    updateBackground(true);
  }
};

onMounted(fetchWeather);
</script>

<style scoped>
:root {
  --bg: #e7f7f6;
  --primary: #17a2a8;
  --primary-dark: #0f6f73;
  --text: #ffffff;
  --subtext: #d0e0e0;
  --shadow: rgba(0,0,0,0.2);
}

body {
  margin: 0;
  padding: 30px 20px;
  font-family: 'Inter', Arial, sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: var(--text);
  transition: background-image 0.6s ease-in-out, background-color 0.4s ease-in-out;
}

h1 {
  color: var(--text);
  text-align: center;
  margin-bottom: 25px;
  font-size: 2.4rem;
  text-shadow: 2px 2px 6px rgba(0,0,0,0.5);
}

.search-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
}

input {
  padding: 12px 14px;
  width: 260px;
  border-radius: 10px;
  border: 1px solid #aacdce;
  font-size: 1rem;
  outline: none;
}

input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(23, 162, 168, 0.15);
}

button {
  background: var(--primary);
  color: white;
  border: none;
  padding: 12px 18px;
  border-radius: 10px;
  font-size: 1rem;
  cursor: pointer;
}

button:hover {
  background: var(--primary-dark);
}

.error {
  color: red;
  text-align: center;
  margin-top: 10px;
  font-weight: bold;
}

/* --- cards row --- */
.cards {
  display: flex;
  justify-content: space-between;
  flex-wrap: nowrap;
  gap: 18px;
  margin-top: 28px;
  overflow-x: auto;
  width: 100%;
}

.card {
  flex: 1 1 160px;
  max-width: 180px;
  background: #2f3e3e; 
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 4px 10px var(--shadow);
  border: 1px solid #1f2a2a;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  color: white;
}

.card h3 {
  color: #ffffff;
}

.card img {
  width: 70px;
}

.card p,
.desc {
  color: #d0e0e0;
  font-weight: 500;
}

/* chart styling */
canvas {
  background: #2f3e3e;  
  color: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 10px var(--shadow);
  margin-top: 20px;
}

/* responsive */
@media (max-width: 600px) {
  .cards {
    flex-wrap: nowrap;
    overflow-x: auto;
  }
  .card {
    width: 140px;
    padding: 14px;
  }
  input {
    width: 180px;
  }
}
</style>
