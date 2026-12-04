import { Route, Switch } from 'wouter';
import NotFound from '@/pages/not-found';
import WeatherPage from '@/pages/weather';

export default function App() {
  return (
    <Switch>
      <Route path="/" component={WeatherPage} />
      <Route component={NotFound} />
    </Switch>
  );
}
