# 101496942_comp3123_labtest2

A React weather app for searching a city and viewing its current conditions from live public weather data.

## Setup and run

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

The app uses React, Vite, TypeScript, Tailwind CSS, and RxJS.

## Weather data

The app uses the **Open-Meteo API** directly, with no API key. **Open-Meteo is the allowed free alternative** for this project.

- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Current conditions and daily sunrise/sunset: `https://api.open-meteo.com/v1/forecast`

The attached OpenWeatherMap JSON is reference sample data rather than live output. The app does not use that attachment as its source of current weather.

## Key concepts

- `lookupWeather` in `src/services/weather-service.ts` composes geocoding and forecast requests as an RxJS Observable.
- `useWeather` in `src/hooks/use-weather.ts` subscribes through `useEffect` and exposes idle, loading, success, no-results, and error states.
- `WeatherPage` owns the city-search state; `CurrentConditions` and `WeatherDetail` display the returned data through props.
- WMO weather codes are translated into plain-language condition text, shown beside the OpenWeatherMap icon `10d@2x.png`.
- Temperature is displayed in Celsius; wind and other measurements remain in the units returned by the API.

## API response screenshots

The Postman collection is at `postman/weather-api.postman_collection.json`.

1. Import the collection into Postman.
2. Run **City geocoding** first. Its test script stores the returned latitude and longitude.
3. Run **Current weather and sunrise/sunset**.
4. Capture a screenshot of each successful Postman response for the lab submission.

The checked-in OpenWeatherMap JSON is an instructor-provided sample from 2020. Keep it labeled as sample data; it is not a current API response and is not used by the app.

## App screenshots and submission

The app loads Toronto by default. The screenshots below show the live current-conditions view at desktop and mobile sizes. Search results require network access to Open-Meteo.

![Toronto weather on desktop](screenshots/weather-toronto.jpg)

![Toronto weather on a phone-sized viewport](screenshots/weather-mobile-full.jpg)

To capture another required output, search for a different city. Import the Postman collection and capture both successful API responses as described above.

Place the output screenshots in one DOCX or PDF and include the GitHub repository URL in that document. Create the repository with the exact name `101496942_comp3123_labtest2`, push the project source, and include that link in the D2L submission comment. The GitHub URL has not been assigned in this starter.

## Hosting

The standalone project includes `vercel.json` for a Vercel SPA deployment. After pushing the standalone project to GitHub, import that repository in Vercel and deploy with the default Vite settings (build command `npm run build`, output directory `dist`). The assignment also permits Railway or Render.
