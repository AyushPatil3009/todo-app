// src/api.js

const API_KEY = '921779757069558c8f34506422104cfc'; 
// const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const BASE_URL = 'https://api.openweathermap.org/geo/1.0/direct';

export async function getWeatherByCity(city) {
    // 1. Guard clause to prevent empty searches
    if (!city || city.trim() === "") {
        throw new Error("Please enter a city name.");
    }

    try {
        // --- GEOCODING API CALL ---
        const geoResponse = await fetch(`${BASE_URL}?q=${city}&limit=5&appid=${API_KEY}`);

        if (!geoResponse.ok) {
            throw new Error(`Geocoding Server Error: ${geoResponse.status}`);
        }

        const data = await geoResponse.json();

        // 2. Safely handle "City Not Found" (API returns an empty array)
        if (!data || data.length === 0) {
            throw new Error(`We couldn't find the city "${city}". Please check your spelling.`);
        }

        const { name, lat, lon, state, country } = data[0];
        console.log(`City: ${name}, State: ${state || 'N/A'}, Country: ${country}, Lat: ${lat}, Lon: ${lon}`);

        // --- WEATHER API CALL ---
        const weatherResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

        if (!weatherResponse.ok) {
            throw new Error(`Weather Data Error: ${weatherResponse.status}`);
        }

        const weatherData = await weatherResponse.json();
        const { main, weather, wind } = weatherData;

        // Return a clean, formatted object
        return {
            city: name,
            temperature: Math.round(main.temp),
            feelsLike: Math.round(main.feels_like),
            humidity: main.humidity,
            description: weather[0].description,
            icon: weather[0].icon,
            windSpeed: wind.speed,
            lat: lat,
            lon: lon,
            state: state || null, // Handle undefined states nicely
            country: country
        };

    } catch (error) {
        // 3. Single catch block to handle all errors gracefully
        console.error("Weather App Error:", error.message);
        throw error; 
    }
}


// Fetch the 5-Day Forecast
export async function getForecastByCity(city) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);        if (!response.ok) throw new Error("Forecast data not found.");

        const data = await response.json();

        // The Developer Trick: The API gives 40 results (every 3 hours). 
        // We filter the array to only grab the forecast for 12:00 PM each day.
        const dailyForecasts = data.list.filter(reading => reading.dt_txt.includes("12:00:00"));

        // Format the filtered array to keep only what the UI needs
        return dailyForecasts.map(day => ({
            date: new Date(day.dt_txt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
            temperature: Math.round(day.main.temp),
            icon: day.weather[0].icon
        }));

    } catch (error) {
        console.error("Forecast API Error:", error.message);
        return []; // Return an empty array if it fails so the UI doesn't crash
    }
}