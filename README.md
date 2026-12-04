# Weather App – COMP3123 Lab Test 2

## Project Description

This project is a weather application built using React for COMP3123 Lab Test 2. It allows users to search for any city and view its current weather conditions using the OpenWeatherMap API.

The application displays the current temperature, weather conditions, weather icon, feels-like temperature, humidity, and wind speed. It also includes a dynamic background that changes between a daytime and nighttime theme depending on the city's sunrise and sunset times.

## Technologies Used

- **React** – Building the user interface.
- **JavaScript** – Application functionality.
- **CSS** – Styling and responsive layout.
- **OpenWeatherMap API** – Retrieving current weather information.
- **Fetch API** – Making HTTP requests.
- **RxJS** – Using observables to handle asynchronous API requests.
- **Vite** – Development server and build tool.

## Features

- Search for weather by city name.
- Display current temperature in Celsius.
- Display weather conditions and corresponding weather icons.
- Show humidity, wind speed, and feels-like temperature.
- Automatically load Toronto weather when the application starts.
- Dynamic day and night backgrounds based on local sunrise and sunset times.
- Loading and error messages.
- Responsive user interface.

## API Used

This application uses the **OpenWeatherMap Current Weather Data API**.

API endpoint:

`https://api.openweathermap.org/data/2.5/weather`

The application uses the following API information:

- City name
- Country
- Temperature
- Feels-like temperature
- Weather description
- Weather icon
- Humidity
- Wind speed
- Sunrise and sunset times

An API key is required to use the service.

## Installation and Setup

1. Clone the repository:

   `git clone YOUR_GITHUB_REPOSITORY_URL`

2. Navigate into the project folder:

   `cd YOUR_PROJECT_FOLDER`

3. Install dependencies:

   `npm install`

4. Create a `.env` file in the project root.

5. Add your OpenWeatherMap API key:

   `VITE_OPENWEATHER_API_KEY=YOUR_API_KEY`

6. Start the development server:

   `npm run dev`

7. Open the local URL provided by Vite in your browser.

## Screenshots

Application screenshots will be added here.

### Main Application
<!-- Add main application screenshot here -->

### City Search
<!-- Add screenshot showing another searched city here -->

### Postman API Response
<!-- Add successful Postman response screenshot here -->

## Notes and Assumptions

- Temperature is displayed in Celsius.
- Wind speed is displayed in metres per second.
- Toronto is the default city when the application first loads.
- Users must enter a valid city name to retrieve weather information.
- The daytime and nighttime themes are determined using the sunrise and sunset timestamps returned by the API.
- An active OpenWeatherMap API key is required.
- The API key is stored in an environment variable and should not be committed to GitHub.

## Author

COMP3123 Lab Test 2  
Student ID: 101573321