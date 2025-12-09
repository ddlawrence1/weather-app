export async function getForecast(city) {

const API_KEY = "7c5ca73243ce41b75879316c8a569970";
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

  const url =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=imperial&appid=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("City not found");

  return await res.json();
}
