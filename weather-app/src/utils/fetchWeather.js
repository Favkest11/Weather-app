/** Error with a message that can be shown to the user. */
export class WeatherError extends Error {}

async function getJson(url) {
  let response;
  try {
    // without a time limit a stuck request would show "Loading" forever
    response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  } catch {
    throw new WeatherError("The weather service did not respond. Check your internet and try again.");
  }
  // fetch() does not fail on 4xx/5xx answers, so the status has to be checked
  if (response.status === 429) {
    throw new WeatherError("The weather service has reached its request limit. Please try again later.");
  }
  if (!response.ok) {
    throw new WeatherError("The weather service is not available right now. Please try again later.");
  }
  return response.json();
}

/** Finds a city by name and loads its forecast. */
export async function fetchWeather(cityName) {
  const geo = await getJson(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&format=json`
  );
  const place = geo.results?.[0];
  if (!place) {
    throw new WeatherError(`City "${cityName}" was not found. Check the spelling.`);
  }

  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weathercode",
    hourly: "temperature_2m,weathercode",
    daily: "weathercode,precipitation_sum",
    timezone: "auto",
  });
  const weather = await getJson(`https://api.open-meteo.com/v1/forecast?${params}`);
  return { city: place.name, weather };
}
