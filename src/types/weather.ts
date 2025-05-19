
export interface City {
  id: string;
  name: string;
}

export interface WeatherData {
  city: City;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export interface ForecastItem {
  date: string;
  condition: string;
  maxTemp: number;
  minTemp: number;
}

export interface ForecastData {
  city: City;
  forecast: ForecastItem[];
}
