import { useEffect, useState } from 'react';
import { lookupWeather, type WeatherLookup } from '@/services/weather-service';

export type WeatherState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: WeatherLookup }
  | { status: 'not-found' }
  | { status: 'error'; message: string };

export function useWeather(city: string, requestNumber: number) {
  const [state, setState] = useState<WeatherState>({ status: 'idle' });

  useEffect(() => {
    if (!city || requestNumber === 0) return;
    setState({ status: 'loading' });
    const subscription = lookupWeather(city).subscribe({
      next: (data) => setState(data.location && data.current ? { status: 'success', data } : { status: 'not-found' }),
      error: (error: unknown) => setState({
        status: 'error',
        message: error instanceof Error ? error.message : 'Weather could not be loaded. Please try again.',
      }),
    });
    return () => subscription.unsubscribe();
  }, [city, requestNumber]);

  return state;
}
