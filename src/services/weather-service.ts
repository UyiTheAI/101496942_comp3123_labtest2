import { defer, from, map, Observable, switchMap } from 'rxjs';

export type GeoLocation = {
  name: string;
  admin1?: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
};

export type CurrentWeather = {
  temperatureC: number;
  apparentTemperatureC: number;
  humidity: number;
  weatherCode: number;
  precipitationMm: number;
  cloudCover: number;
  pressureMslHpa: number;
  windSpeedKmh: number;
  windDirectionDeg: number;
  time: string;
  sunrise: string;
  sunset: string;
};

export type WeatherLookup = {
  location: GeoLocation | null;
  current: CurrentWeather | null;
};

type GeocodingResponse = { results?: GeoLocation[] };
type ForecastResponse = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    precipitation: number;
    cloud_cover: number;
    pressure_msl: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    time: string;
  };
  daily: { sunrise?: string[]; sunset?: string[] };
};

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Weather service returned ${response.status}. Please try again.`);
  return response.json() as Promise<T>;
}

export function lookupWeather(city: string): Observable<WeatherLookup> {
  const geocodingUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
  geocodingUrl.search = new URLSearchParams({ name: city, count: '1', language: 'en', format: 'json' }).toString();

  return defer(() => from(getJson<GeocodingResponse>(geocodingUrl.toString()))).pipe(
    switchMap((geocoding) => {
      const location = geocoding.results?.[0];
      if (!location) return from([{ location: null, current: null }]);

      const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
      forecastUrl.search = new URLSearchParams({
        latitude: String(location.latitude),
        longitude: String(location.longitude),
        current: [
          'temperature_2m', 'apparent_temperature', 'relative_humidity_2m', 'weather_code',
          'precipitation', 'cloud_cover', 'pressure_msl', 'wind_speed_10m',
          'wind_direction_10m',
        ].join(','),
        daily: 'sunrise,sunset',
        timezone: location.timezone || 'auto',
        forecast_days: '1',
      }).toString();

      return defer(() => from(getJson<ForecastResponse>(forecastUrl.toString()))).pipe(
        map((forecast) => ({
          location,
          current: {
            temperatureC: forecast.current.temperature_2m,
            apparentTemperatureC: forecast.current.apparent_temperature,
            humidity: forecast.current.relative_humidity_2m,
            weatherCode: forecast.current.weather_code,
            precipitationMm: forecast.current.precipitation,
            cloudCover: forecast.current.cloud_cover,
            pressureMslHpa: forecast.current.pressure_msl,
            windSpeedKmh: forecast.current.wind_speed_10m,
            windDirectionDeg: forecast.current.wind_direction_10m,
            time: forecast.current.time,
            sunrise: forecast.daily.sunrise?.[0] ?? '',
            sunset: forecast.daily.sunset?.[0] ?? '',
          },
        })),
      );
    }),
  );
}
