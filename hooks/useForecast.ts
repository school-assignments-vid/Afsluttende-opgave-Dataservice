import useSWR from "swr";
import { ForecastResponse } from "../interfaces/weather";

async function fetcher(url: string): Promise<ForecastResponse> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Failed to fetch weather data");
  }
  return res.json();
}

export function useForecast(lat: number | null, lon: number | null) {
  const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_KEY;

  const url =
    lat !== null && lon !== null
      ? `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      : null;

  const { data, error, isLoading } = useSWR<ForecastResponse>(url, fetcher);

  return {
    forecast: data,
    isLoading,
    error,
  };
}
