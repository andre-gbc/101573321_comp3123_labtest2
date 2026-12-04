
import { from } from "rxjs";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export const getWeather = (city) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    return from(
        fetch(url).then(async response => {
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Weather request failed");
            }

            return data;
        })
    );
};
