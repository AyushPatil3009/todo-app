// src/ui.js

const weatherContainer = document.getElementById('weather-container');
const alertContainer = document.getElementById('alert-container');

export function renderWeather(weatherData) {
    // OpenWeather provides an official URL to fetch the image icon
    const iconUrl = `https://openweathermap.org/img/wn/${weatherData.icon}@4x.png`;

    const weatherHTML = `
        <div class="glass-card p-4 text-center shadow-lg fade-in">
            <h2 class="fw-bold text-white mb-0 text-capitalize">${weatherData.city}</h2>
            <p class="text-light text-capitalize mb-2">${weatherData.description}</p>
            <img src="${iconUrl}" alt="Weather Icon" class="weather-icon">
            
            <div class="mb-4">
                <span class="temp-display">${weatherData.temperature}°</span>
            </div>

            <div class="row g-3">
                <div class="col-6">
                    <div class="detail-box text-white">
                        <small class="d-block text-light fw-bold text-uppercase">
                            <i class="bi bi-thermometer-half fs-5 me-1"></i> Feels Like
                        </small>
                        <span class="fs-5 fw-bold">${weatherData.feelsLike}°C</span>
                    </div>
                </div>
                <div class="col-6">
                    <div class="detail-box text-white">
                        <small class="d-block text-light fw-bold text-uppercase">
                            <i class="bi bi-droplet-fill fs-5 me-1 text-info"></i> Humidity
                        </small>
                        <span class="fs-5 fw-bold">${weatherData.humidity}%</span>
                    </div>
                </div>
                <div class="col-6">
                    <div class="detail-box text-white">
                        <small class="d-block text-light fw-bold text-uppercase">
                            <i class="bi bi-wind fs-5 me-1 text-light"></i> Wind Speed
                        </small>
                        <span class="fs-5 fw-bold">${weatherData.windSpeed} km/h</span>
                    </div>
                </div>
                <div class="col-6">
                    <div class="detail-box text-white">
                        <small class="d-block text-light fw-bold text-uppercase">
                            <i class="bi bi-geo-alt fs-5 me-1 text-light"></i> Location
                        </small>
                        <span class="fs-5 fw-bold">${weatherData.state}, ${weatherData.country}</span>
                    </div>
                </div>  
            </div>
        </div> `;
    weatherContainer.innerHTML = weatherHTML;
}


export function showLoading() {
    weatherContainer.innerHTML = `
        <div class="glass-card p-5 text-center text-white shadow-lg">
            <div class="spinner-border text-light mb-3" role="status"></div>
            <p class="mb-0 fw-bold">Fetching latest weather...</p>
        </div>
    `;
}

export function showAlert(message, type = 'danger') {
    const alertHTML = `
        <div class="alert alert-${type} alert-dismissible fade show shadow-sm text-center fw-bold" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    alertContainer.innerHTML = alertHTML;

    // Auto-remove after 4 seconds
    setTimeout(() => {
        alertContainer.innerHTML = '';
    }, 4000);
}


const forecastContainer = document.getElementById('forecast-container');

export function renderForecast(forecastArray) {
    forecastContainer.innerHTML = '';

    // If there is no data, don't render anything
    if (!forecastArray || forecastArray.length === 0) return;

    // Loop through the 5 days and create a mini-card for each
    const forecastHTML = forecastArray.map(day => `
        <div class="col">
            <div class="glass-card p-3 text-center shadow-sm h-100 d-flex flex-column justify-content-center align-items-center">
                <small class="text-light fw-bold mb-1">${day.date}</small>
                <img src="https://openweathermap.org/img/wn/${day.icon}@2x.png" alt="Icon" style="width: 50px;">
                <span class="fs-5 fw-bold text-white">${day.temperature}°</span>
            </div>
        </div>
    `).join('');

    forecastContainer.innerHTML = forecastHTML;
}

// Update your existing showLoading and error reset logic to also clear the forecast!
export function clearForecast() {
    forecastContainer.innerHTML = '';
}