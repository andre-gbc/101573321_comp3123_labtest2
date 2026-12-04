
function WeatherCard({ weather }) {
    if (!weather) {
        return null;
    }

    const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

    return (
        <div className="weather-card">
            <h2>{weather.name}, {weather.sys.country}</h2>

            <img src={iconUrl} alt={weather.weather[0].description} />

            <h1>{Math.round(weather.main.temp)}°C</h1>

            <h3>{weather.weather[0].description}</h3>




            <div className="weather-details">
                <div>
                    <p>Feels Like</p>
                    <strong>{Math.round(weather.main.feels_like)}°C</strong>
                </div>

                <div>
                    <p>Humidity</p>
                    <strong>{weather.main.humidity}%</strong>
                </div>

                <div>
                    <p>Wind Speed</p>
                    <strong>{weather.wind.speed} m/s</strong>
                </div>
            </div>
        </div>
    );
}

export default WeatherCard;
