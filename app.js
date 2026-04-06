/**
 * Weather Dashboard Logic
 * Focus: Premium transitions, dynamic rendering, and UI states.
 */

// 1. Initialize Lucide Icons (Premium minimal icon set)
document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        lucide.createIcons();
    }
    renderHourlyForecast();
    renderDailyForecast();
    updateDateTime();
});

// 2. Real-time Clock and Date Update
function updateDateTime() {
    const timer = setInterval(() => {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            month: 'short', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        };
        const dateString = now.toLocaleDateString('en-US', options);
        document.getElementById('current-date').textContent = dateString;
    }, 1000);
}

// 3. Mock Data for Forecasts (Simulating an API response)
const hourlyData = [
    { time: "Now", temp: 72, icon: "sun" },
    { time: "1 PM", temp: 74, icon: "sun" },
    { time: "2 PM", temp: 76, icon: "cloud-sun" },
    { time: "3 PM", temp: 75, icon: "cloud" },
    { time: "4 PM", temp: 71, icon: "cloud-rain" },
    { time: "5 PM", temp: 68, icon: "cloud-rain" },
    { time: "6 PM", temp: 65, icon: "cloud" }
];

const dailyData = [
    { day: "Tue", max: 78, min: 62, icon: "sun" },
    { day: "Wed", max: 74, min: 60, icon: "cloud-sun" },
    { day: "Thu", max: 68, min: 58, icon: "cloud-rain" },
    { day: "Fri", max: 70, min: 59, icon: "cloud" },
    { day: "Sat", max: 82, min: 65, icon: "sun" }
];

// 4. Render Hourly Cards (Horizontal Scroll)
function renderHourlyForecast() {
    const container = document.getElementById('hourly-container');
    container.innerHTML = hourlyData.map(item => `
        <div class="flex flex-col items-center min-w-[90px] p-4 bg-white/10 rounded-2xl backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer border border-white/10">
            <span class="text-xs text-white/70 mb-2 font-medium">${item.time}</span>
            <i data-lucide="${item.icon}" class="w-6 h-6 mb-2"></i>
            <span class="text-lg font-bold">${item.temp}°</span>
        </div>
    `).join('');
    lucide.createIcons();
}

// 5. Render 7-Day List
function renderDailyForecast() {
    const container = document.getElementById('daily-container');
    container.innerHTML = dailyData.map(item => `
        <div class="flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-all">
            <span class="w-12 font-semibold text-white/90">${item.day}</span>
            <div class="flex items-center gap-2">
                <i data-lucide="${item.icon}" class="w-5 h-5 text-white/80"></i>
            </div>
            <div class="flex gap-4 w-24 justify-end">
                <span class="font-bold text-white">${item.max}°</span>
                <span class="text-white/40">${item.min}°</span>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

/**
 * 6. Dynamic Theme Swapper
 * Changes the background gradient and primary icons based on weather state.
 */
function updateWeatherTheme(state) {
    const body = document.getElementById('app-body');
    const mainIcon = document.getElementById('main-weather-icon');
    
    // Smooth fade transition class (Tailwind duration-1000)
    body.className = "min-h-screen text-white font-sans transition-all duration-1000 p-6";
    
    const themes = {
        sunny: {
            bg: "bg-gradient-to-br from-orange-400 via-red-400 to-pink-500",
            icon: "sun",
            desc: "Clear Skies"
        },
        rainy: {
            bg: "bg-gradient-to-br from-slate-700 via-blue-800 to-indigo-900",
            icon: "cloud-rain",
            desc: "Heavy Rain"
        },
        storm: {
            bg: "bg-gradient-to-br from-gray-900 via-purple-900 to-violet-950",
            icon: "cloud-lightning",
            desc: "Thunderstorm"
        }
    };

    const selected = themes[state] || themes.sunny;
    
    // Apply changes
    body.classList.add(...selected.bg.split(' '));
    mainIcon.setAttribute('data-lucide', selected.icon);
    document.getElementById('weather-desc').textContent = selected.desc;
    
    // Re-initialize the updated icon
    lucide.createIcons();
}

// 7. AI Suggestion Logic
function getAISuggestion(temp, condition) {
    const card = document.getElementById('ai-suggestion-text');
    if (temp > 80) {
        card.textContent = "High heat detected. Best time for a walk is after 6 PM.";
    } else if (condition === 'rain') {
        card.textContent = "Rain alert: Carry an umbrella if you're heading out in 30 mins.";
    } else {
        card.textContent = "UV levels are low. Great day for outdoor activities!";
    }
}