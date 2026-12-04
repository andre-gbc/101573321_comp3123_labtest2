
import { useState, useEffect, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getWeather } from "./services/weatherService";
import "./App.css";




function App() {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const isDay = weather
          ? weather.dt >= weather.sys.sunrise &&
            weather.dt < weather.sys.sunset
          : true;

    const searchWeather = useCallback((city) => {
        setLoading(true);
        setError("");
        

        return getWeather(city).subscribe({
            next: (data) => {
                setWeather(data);
                setLoading(false);
            },
            error: (err) => {
              console.error("Weather API Error:", err);
              setError(err.message);
              setWeather(null);
              setLoading(false);
}
        });
    }, []);


    useEffect(() => {
        const subscription = searchWeather("Toronto");

        return () => subscription.unsubscribe();
    }, [searchWeather]);

    return (
        <div className={`weather-page ${isDay ? "day-theme" : "night-theme"}`}>
    <div className="weather-app">
            <h1>Weather App</h1>
            <p>Check the current weather in any city</p>

            <SearchBar onSearch={searchWeather} />

            {loading && <p>Weather info loading...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && (
                <WeatherCard weather={weather} />
            )}
        </div>
        </div>
    );
}

export default App;
