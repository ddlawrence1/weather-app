import axios from "axios";

const API_KEY = "7c5ca73243ce41b75879316c8a569970";
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

export async function getForecast(city = "") {
  if (!city || city.trim() === "") {
    throw new Error("Please enter a city name.");
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city.trim(),
        units: "imperial",
        appid: API_KEY
      }
    });

    
    if (!response.data || !response.data.city || !response.data.list) {
      throw new Error("Invalid city or forecast unavailable.");
    }

    return response.data;
  } catch (error) {
  
    if (error.response?.status === 404) {
      throw new Error("City not found. Please enter a valid city.");
    }

    throw new Error("Weather service unavailable. Try again later.");
  }
}

