// --- DOM Elements ---
const cityInput = document.getElementById('cityInput');
const searchButton = document.getElementById('searchButton');
const locationButton = document.getElementById('locationButton');
const loader = document.getElementById('loader');
const errorMessage = document.getElementById('error-message');
const weatherContent = document.getElementById('weather-content');
const weatherBody = document.getElementById('weather-body');
const weatherIconContainer = document.getElementById('weather-icon-container');
const weatherContainer = document.getElementById('weather-container');

// --- Data Display Elements ---
const cityNameEl = document.getElementById('cityName');
const dateEl = document.getElementById('date');
const temperatureEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const feelsLikeEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');
const pressureEl = document.getElementById('pressure');
const sunriseEl = document.getElementById('sunrise');
const sunsetEl = document.getElementById('sunset');
const forecastContainer = document.getElementById('forecast-container');
const visibilityEl = document.getElementById('visibility');

// --- API Configuration ---
const API_KEY = 'eaf51227ef0b5023cba315c8ccb5f548'; // Replace with your key

// --- Animated SVG Icons ---
const svgIcons = {
    '01d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M32 16.11a15.89 15.89 0 1 0 15.89 15.89A15.89 15.89 0 0 0 32 16.11Z" fill="#fcc34f" stroke="#fcc34f" stroke-miterlimit="10" stroke-width=".5"></path><path d="M32 10.23v-4m0 47.54v-4m11.91-37.45 2.83-2.83m-29.47 29.47 2.83-2.83m0-23.81-2.83-2.83m29.47 29.47-2.83-2.83M10.23 32h-4m47.54 0h-4" fill="none" stroke="#fcc34f" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"></path></svg>`,
    '01n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M32.01 46a14 14 0 0 0 13.91-12.55 11.48 11.48 0 0 1-2.13.23 11.5 11.5 0 0 1-1.42-23A14 14 0 0 0 18 32a13.92 13.92 0 0 0 14.01 14Z" fill="#f3d162" stroke="#f3d162" stroke-miterlimit="10" stroke-width=".5"/></svg>`,
    '02d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#e6e7e8" stroke="#e6e7e8" stroke-linejoin="round" stroke-width="1.2" transform="translate(5, 10)"/><path d="M32 10.23v-4m11.91-3.42 2.83-2.83" fill="none" stroke="#fcc34f" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" transform="translate(-10, 0)"/></svg>`,
    '02n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#e6e7e8" stroke="#e6e7e8" stroke-linejoin="round" stroke-width="1.2"/><path d="M32.01 46a14 14 0 0 0 13.91-12.55 11.48 11.48 0 0 1-2.13.23 11.5 11.5 0 0 1-1.42-23A14 14 0 0 0 18 32a13.92 13.92 0 0 0 14.01 14Z" fill="#f3d162" stroke="#f3d162" stroke-miterlimit="10" stroke-width=".5" transform="translate(-15, -5)"/></svg>`,
    '03d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#e6e7e8" stroke="#e6e7e8" stroke-linejoin="round" stroke-width="1.2"/></svg>`,
    '03n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#e6e7e8" stroke="#e6e7e8" stroke-linejoin="round" stroke-width="1.2"/></svg>`,
    '04d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#b0b1b2" stroke="#b0b1b2" stroke-linejoin="round" stroke-width="1.2"/><path d="M29.5 28.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 1.5 36.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#e6e7e8" stroke="#e6e7e8" stroke-linejoin="round" stroke-width="1.2" transform="translate(10, -5)"/></svg>`,
    '04n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#b0b1b2" stroke="#b0b1b2" stroke-linejoin="round" stroke-width="1.2"/><path d="M29.5 28.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 1.5 36.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#e6e7e8" stroke="#e6e7e8" stroke-linejoin="round" stroke-width="1.2" transform="translate(10, -5)"/></svg>`,
    '09d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#9ca3af" stroke="#9ca3af" stroke-linejoin="round" stroke-width="1.2"/><path d="M24 47v8m8-8v8m8-8v8" fill="none" stroke="#6b7280" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"/></svg>`,
    '09n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#9ca3af" stroke="#9ca3af" stroke-linejoin="round" stroke-width="1.2"/><path d="M24 47v8m8-8v8m8-8v8" fill="none" stroke="#6b7280" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"/></svg>`,
    '10d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#9ca3af" stroke="#9ca3af" stroke-linejoin="round" stroke-width="1.2"/><path d="M24 47v8m8-8v8m8-8v8" fill="none" stroke="#3b82f6" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" transform="translate(0, 2)"/></svg>`,
    '10n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#9ca3af" stroke="#9ca3af" stroke-linejoin="round" stroke-width="1.2"/><path d="M24 47v8m8-8v8m8-8v8" fill="none" stroke="#3b82f6" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" transform="translate(0, 2)"/></svg>`,
    '11d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#6b7280" stroke="#6b7280" stroke-linejoin="round" stroke-width="1.2"/><path d="m29 42-4 6h14l-4-6" fill="#f3d162" stroke="#f3d162" stroke-miterlimit="10" stroke-width=".5"/></svg>`,
    '11n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#6b7280" stroke="#6b7280" stroke-linejoin="round" stroke-width="1.2"/><path d="m29 42-4 6h14l-4-6" fill="#f3d162" stroke="#f3d162" stroke-miterlimit="10" stroke-width=".5"/></svg>`,
    '13d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#d1d5db" stroke="#d1d5db" stroke-linejoin="round" stroke-width="1.2"/><path d="m24 45 4 4 4-4m-4-4v8m8 2 4 4 4-4m-4-4v8m-12 2 4 4 4-4m-4-4v8" fill="none" stroke="#9ca3af" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"/></svg>`,
    '13n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M46.5 31.5h-.32a10.49 10.49 0 0 0-19.11-8.43A8.49 8.49 0 0 0 18.5 39.5h28a8.49 8.49 0 0 0 .5-16.98Z" fill="#d1d5db" stroke="#d1d5db" stroke-linejoin="round" stroke-width="1.2"/><path d="m24 45 4 4 4-4m-4-4v8m8 2 4 4 4-4m-4-4v8m-12 2 4 4 4-4m-4-4v8" fill="none" stroke="#9ca3af" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"/></svg>`,
    '50d': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M15 26h34m-34 6h34m-34 6h34" fill="none" stroke="#d1d5db" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"/></svg>`,
    '50n': `<svg class="weather-icon-float" viewBox="0 0 64 64"><path d="M15 26h34m-34 6h34m-34 6h34" fill="none" stroke="#d1d5db" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2"/></svg>`,
};

const forecastIconMap = { '01d': '☀️', '01n': '🌙', '02d': '⛅️', '02n': '☁️', '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️', '09d': '🌧', '09n': '🌧', '10d': '🌦', '10n': '🌧', '11d': '⛈', '11n': '⛈', '13d': '❄️', '13n': '❄️', '50d': '🌫', '50n': '🌫' };
const backgroundGradients = { 'Clear': 'from-blue-400 via-cyan-300 to-yellow-300', 'Clouds': 'from-gray-400 via-gray-500 to-slate-600', 'Rain': 'from-blue-500 via-indigo-600 to-gray-800', 'Drizzle': 'from-sky-400 via-blue-500 to-indigo-600', 'Thunderstorm': 'from-gray-700 via-purple-800 to-black', 'Snow': 'from-sky-200 via-blue-300 to-gray-400', 'Mist': 'from-slate-300 to-gray-400', 'Fog': 'from-slate-300 to-gray-400', 'Haze': 'from-yellow-200 to-gray-400', 'Default': 'from-gray-800 via-gray-900 to-black' };

// --- Event Listeners ---
searchButton.addEventListener('click', handleSearch);
locationButton.addEventListener('click', fetchWeatherByCoords);
cityInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSearch(); });

// --- Functions ---
function handleSearch() {
    const city = cityInput.value.trim();
    if (city) fetchWeatherData(`q=${city}`);
    else alert('Please enter a city name.');
}

async function fetchWeatherByCoords() {
    if (!navigator.geolocation) {
        displayError("Geolocation is not supported by your browser.");
        return;
    }
    navigator.geolocation.getCurrentPosition(
        position => fetchWeatherData(`lat=${position.coords.latitude}&lon=${position.coords.longitude}`),
        () => {
            displayError("Location access denied. Showing weather for last searched city.");
            loadFallbackWeather(); // Use fallback if location is denied
        }
    );
}

function loadFallbackWeather() {
    const lastQuery = localStorage.getItem('lastCityQuery');
    if (lastQuery) {
        fetchWeatherData(lastQuery);
    } else {
        fetchWeatherData('q=London'); // Default to London if no history
    }
}

async function fetchWeatherData(query) {
    if (API_KEY === 'YOUR_API_KEY_HERE') return displayError('Please add your OpenWeatherMap API key to start.');
    
    showLoading(true);

    const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${API_KEY}&units=metric`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?${query}&appid=${API_KEY}&units=metric`;

    try {
        const [currentRes, forecastRes] = await Promise.all([ fetch(currentWeatherUrl), fetch(forecastUrl) ]);
        if (!currentRes.ok || !forecastRes.ok) throw new Error('City not found');
        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();
        updateUI(currentData, forecastData);
        localStorage.setItem('lastCityQuery', query);
    } catch (error) {
        console.error(error);
        displayError('City not found. Please try again.');
    } finally {
        showLoading(false);
    }
}

function showLoading(isLoading) {
    loader.classList.toggle('hidden', !isLoading);
    errorMessage.classList.add('hidden');
    weatherContent.classList.toggle('content-hidden', isLoading);
}

function displayError(message) {
    errorMessage.innerHTML = `<p class="text-lg">${message}</p>`;
    errorMessage.classList.remove('hidden');
    // Hide the loader if an error occurs
    loader.classList.add('hidden');
    // Ensure content area is hidden on error to prevent showing stale data
    weatherContent.classList.add('content-hidden');
}


function formatTime(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
}

function updateUI(currentData, forecastData) {
    errorMessage.classList.add('hidden');
    
    weatherIconContainer.innerHTML = svgIcons[currentData.weather[0].icon] || svgIcons['01d'];
    cityNameEl.textContent = `${currentData.name}, ${currentData.sys.country}`;
    const now = new Date();
    dateEl.textContent = `${now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}, ${now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`;
    temperatureEl.textContent = `${Math.round(currentData.main.temp)}°`;
    conditionEl.textContent = currentData.weather[0].main;
    feelsLikeEl.textContent = `Feels like ${Math.round(currentData.main.feels_like)}°`;
    humidityEl.textContent = `${currentData.main.humidity}%`;
    windEl.textContent = `${(currentData.wind.speed * 3.6).toFixed(1)} km/h`;
    pressureEl.textContent = `${currentData.main.pressure} hPa`;
    sunriseEl.textContent = formatTime(currentData.sys.sunrise);
    sunsetEl.textContent = formatTime(currentData.sys.sunset);
    visibilityEl.textContent = `${(currentData.visibility / 1000).toFixed(1)} km`;

    document.title = `Weathify | ${currentData.name} | ${Math.round(currentData.main.temp)}°C`;
    
    const weatherCondition = currentData.weather[0].main;
    const gradient = backgroundGradients[weatherCondition] || backgroundGradients['Default'];
    weatherBody.className = weatherBody.className.replace(/from-([a-z]+)-(\d+)/, '').replace(/via-([a-z]+)-(\d+)/, '').replace(/to-([a-z]+)-(\d+)/, '');
    weatherBody.classList.add(...gradient.split(' '), 'aurora-visible');

    updateForecast(forecastData);
    weatherContent.classList.remove('content-hidden');
    lucide.createIcons();
}

function updateForecast(forecastData) {
    forecastContainer.innerHTML = '';
    const dailyForecasts = {};
    for (const forecast of forecastData.list) {
        const date = forecast.dt_txt.split(' ')[0];
        if (!dailyForecasts[date]) dailyForecasts[date] = forecast;
    }
    Object.values(dailyForecasts).slice(1, 6).forEach((forecast, index) => {
        const dayName = new Date(forecast.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
        const card = document.createElement('div');
        card.className = "flex-shrink-0 bg-white/10 p-4 rounded-2xl text-center w-28 transition transform hover:scale-105 hover:-translate-y-2 opacity-0";
        card.style.animation = `slide-in 0.5s ease-out ${index * 0.1 + 0.5}s forwards`;
        card.innerHTML = `<p class="font-medium">${dayName}</p><p class="text-3xl my-2">${forecastIconMap[forecast.weather[0].icon]||'❓'}</p><p class="text-lg font-semibold">${Math.round(forecast.main.temp)}°C</p>`;
        forecastContainer.appendChild(card);
    });
    updateScrollFade(); 
}

// --- INITIALIZE ALL EFFECTS ON LOAD ---
document.addEventListener('DOMContentLoaded', () => {
   fetchWeatherByCoords(); // Prioritize getting user's location
   init3DTiltEffect();
   initScrollFadeEffect();
});

// --- 3D TILT EFFECT ---
function init3DTiltEffect() {
    weatherContainer.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = weatherContainer.getBoundingClientRect();
        const x = e.clientX - left; const y = e.clientY - top;
        const centerX = width / 2; const centerY = height / 2;
        const rotateX = (y - centerY) / centerY * -5;
        const rotateY = (x - centerX) / centerX * 5;
        weatherContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    weatherContainer.addEventListener('mouseleave', () => {
        weatherContainer.style.transform = '';
    });
}

// --- HORIZONTAL SCROLL FADE EFFECT ---
function initScrollFadeEffect() {
    forecastContainer.addEventListener('scroll', updateScrollFade);
}
function updateScrollFade() {
    const { scrollLeft, scrollWidth, clientWidth } = forecastContainer;
    if (scrollWidth <= clientWidth) return forecastContainer.classList.add('no-scroll');
    forecastContainer.classList.remove('no-scroll');
    const tolerance = 1;
    if (scrollLeft <= tolerance) {
        forecastContainer.classList.add('at-start');
        forecastContainer.classList.remove('at-end');
    } else if (scrollLeft >= scrollWidth - clientWidth - tolerance) {
        forecastContainer.classList.add('at-end');
        forecastContainer.classList.remove('at-start');
    } else {
        forecastContainer.classList.remove('at-start', 'at-end');
    }
}