// src/app.js
import { getWeatherByCity, getForecastByCity } from './api.js';
import { renderWeather, showLoading, showAlert, renderForecast, clearForecast } from './ui.js';


const searchForm = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');

// Listen for the user to submit the search form
searchForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 
    const city = cityInput.value.trim();
    if (!city) return;

    try {
        showLoading();
        clearForecast(); // Clear old forecast while loading

        // This fires BOTH network requests at the exact same time instead of waiting for one to finish!
        const [weatherData, forecastData] = await Promise.all([
            getWeatherByCity(city),
            getForecastByCity(city)
        ]);

        // Render both parts of the UI
        renderWeather(weatherData);
        renderForecast(forecastData);

        cityInput.value = '';

    } catch (error) {
        showAlert(error.message);
        clearForecast();
        
        // Reset the main UI to empty state
        document.getElementById('weather-container').innerHTML = `
             <div class="glass-card p-5 text-center text-white shadow-lg">
                <p class="mb-0 fs-5">Search for a city to see the weather.</p>
            </div>
        `;
    }
});