import { useState, type FormEvent } from 'react';
import { useWeather } from '@/hooks/use-weather';
import type { CurrentWeather, GeoLocation } from '@/services/weather-service';

function conditionFor(code: number) {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 51 && code <= 57) return 'Drizzle';
  if (code >= 61 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snowfall';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code === 85 || code === 86) return 'Snow showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Current conditions';
}

function formatTemperature(valueC: number) {
  return `${Math.round(valueC)}°C`;
}

function localClock(value: string) {
  if (!value) return 'Not available';
  return value.includes('T') ? value.split('T')[1].slice(0, 5) : value;
}

function compassDirection(degrees: number) {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(degrees / 45) % 8];
}

function WeatherDetail({
  label, value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="border-t border-border py-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}

function CurrentConditions({
  location, current,
}: {
  location: GeoLocation;
  current: CurrentWeather;
}) {
  const cityLine = [location.admin1, location.country].filter(Boolean).join(', ');
  return (
    <section className="mt-6" aria-label="Current weather">
      <div className="rounded-md border border-border bg-card p-5">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <h2 className="text-xl font-semibold">{location.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{cityLine}</p>
          </div>
          <div className="flex items-center gap-2">
            <img src="https://openweathermap.org/img/wn/10d@2x.png" alt="Weather icon" className="h-12 w-12" />
            <span>{conditionFor(current.weatherCode)}</span>
          </div>
          <p className="text-3xl font-semibold">{formatTemperature(current.temperatureC)}</p>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Local time: {localClock(current.time)} ({location.timezone})
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 sm:grid-cols-4">
          <WeatherDetail label="Feels like" value={formatTemperature(current.apparentTemperatureC)} />
          <WeatherDetail label="Humidity" value={`${current.humidity}%`} />
          <WeatherDetail label="Wind" value={`${current.windSpeedKmh} km/h ${compassDirection(current.windDirectionDeg)}`} />
          <WeatherDetail label="Pressure" value={`${Math.round(current.pressureMslHpa)} hPa`} />
          <WeatherDetail label="Cloud cover" value={`${current.cloudCover}%`} />
          <WeatherDetail label="Precipitation" value={`${current.precipitationMm} mm`} />
          <WeatherDetail label="Sunrise" value={localClock(current.sunrise)} />
          <WeatherDetail label="Sunset" value={localClock(current.sunset)} />
        </dl>
      </div>
    </section>
  );
}

export default function WeatherPage() {
  const [draft, setDraft] = useState('Toronto');
  const [city, setCity] = useState('Toronto');
  const [requestNumber, setRequestNumber] = useState(1);
  const weather = useWeather(city, requestNumber);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextCity = draft.trim();
    if (!nextCity) return;
    setCity(nextCity);
    setRequestNumber((count) => count + 1);
  }

  function retry() {
    setRequestNumber((count) => count + 1);
  }

  return (
    <main className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6 border-b border-border pb-4">
          <h1 className="text-2xl font-semibold">Weather App</h1>
          <p className="mt-1 text-sm text-muted-foreground">Current weather by city</p>
        </header>

        <form onSubmit={submitSearch} className="mb-6">
          <label htmlFor="city-search" className="mb-2 block text-sm font-medium">City</label>
          <div className="flex gap-2">
            <input
              id="city-search"
              type="search"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Search a city"
              autoComplete="off"
              required
              className="min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >Search</button>
          </div>
        </form>

        {weather.status === 'idle' && (
          <p className="text-sm text-muted-foreground" role="status">
            Search for a city to view its current weather.
          </p>
        )}

        {weather.status === 'loading' && (
          <p className="text-sm" role="status">
            Loading current weather…
          </p>
        )}

        {weather.status === 'not-found' && (
          <p className="text-sm" role="status">
            No city was found. Check the spelling and try again.
          </p>
        )}

        {weather.status === 'error' && (
          <div className="space-y-2" role="alert">
            <p className="text-sm">{weather.message}</p>
            <button
              onClick={retry}
              type="button"
              className="rounded-md border border-input px-3 py-1.5 text-sm"
            >
              Try again
            </button>
          </div>
        )}

        {weather.status === 'success' && weather.data.location && weather.data.current && (
          <CurrentConditions location={weather.data.location} current={weather.data.current} />
        )}

        <footer className="mt-6 border-t border-border pt-3 text-sm text-muted-foreground">
          Weather data provided by Open-Meteo.
        </footer>
      </div>
    </main>
  );
}
