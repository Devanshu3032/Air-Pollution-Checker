async function getAQI() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            document.getElementById('location').innerText = `Latitude: ${lat}, Longitude: ${lon}`;

            const apiKey = "YOUR_OPENWEATHER_API_KEY";
            const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

            const response = await fetch(url);
            const data = await response.json();
            const aqi = data.list[0].main.aqi; // 1-5 scale

            let category = "", advice = "";
            switch(aqi) {
                case 1: category="Good"; advice="Safe to go outside."; break;
                case 2: category="Fair"; advice="Minor impact. Sensitive people should take precautions."; break;
                case 3: category="Moderate"; advice="Reduce prolonged outdoor exertion."; break;
                case 4: category="Poor"; advice="Wear mask, avoid outdoor activities."; break;
                case 5: category="Very Poor"; advice="Stay indoors, use air purifier if possible."; break;
            }

            document.getElementById('aqi').innerText = `AQI: ${aqi} (${category})`;
            document.getElementById('advice').innerText = advice;
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}
