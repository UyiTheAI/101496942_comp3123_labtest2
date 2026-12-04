# Weather App

## About the Project

A React weather app that lets users search for a city and view its current weather. Toronto is displayed when the app first opens.

The app shows the current temperature, weather condition, local time, feels-like temperature, humidity, wind, pressure, cloud cover, precipitation, sunrise, and sunset.

## Screenshot

### Main Weather Screen

![Weather app showing the current weather in Toronto](screenshots/weather-toronto.png)

The main screen lets users enter a city name and select **Search** to view its current weather conditions.

## How to Run the Project

1. Open the project folder in a terminal.
2. Install the required packages:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal.

To create a production build, run:

```bash
npm run build
```

## Weather Information

The app uses the Open-Meteo service to find cities and retrieve weather information. It does not require an API key.

- City search: Open-Meteo Geocoding API
- Current conditions and sunrise/sunset: Open-Meteo Forecast API
