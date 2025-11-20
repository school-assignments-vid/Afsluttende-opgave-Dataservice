"use client";

import { useGeolocation } from "@/hooks/useGeolocation";
import { useForecast } from "@/hooks/useForecast";
import { ForecastItem } from "@/interfaces/weather";
import {
  IconMapPinFilled,
  IconAlertTriangle,
  IconForbid,
} from "@tabler/icons-react";

function getWeatherIconUrl(
  iconCode: string,
  size: "@4x" | "@2x" = "@4x"
): string {
  return `http://openweathermap.org/img/wn/${iconCode}${size}.png`;
}

function getDailyForecasts(list: ForecastItem[]): ForecastItem[] {
  const dateMap = new Map<string, ForecastItem>();
  const today = new Date().toISOString().slice(0, 10);

  for (const item of list) {
    const date = item.dt_txt.slice(0, 10);
    const time = item.dt_txt.slice(11, 19);

    if (date > today) {
      if (!dateMap.has(date)) {
        dateMap.set(date, item);
      } else if (time === "12:00:00") {
        dateMap.set(date, item);
      }
    }
  }

  return Array.from(dateMap.values()).slice(0, 4);
}

function ForecastCardSkeleton() {
  return (
    <div className="relative bg-linear-to-br from-indigo-500 to-indigo-700 text-white p-8 col-span-full overflow-hidden min-h-[250px] flex items-stretch animate-pulse">
      <div className="relative z-10 flex w-full">
        <div className="flex-1 space-y-4">
          <div className="h-7 w-56 bg-white/20 rounded-md"></div>
          <div className="h-24 w-40 bg-white/20 rounded-lg mt-4"></div>
          <div className="h-6 w-48 bg-white/20 rounded-md mt-2"></div>
          <div className="h-5 w-36 bg-white/20 rounded-md mt-1"></div>
        </div>

        <div className="flex-none flex items-center justify-end">
          <div className="bg-white/10 p-4 rounded-lg ml-6">
            <div className="flex flex-row space-x-4">
              {[...Array(3)].map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center w-20 space-y-2"
                >
                  <div className="h-4 w-16 bg-white/20 rounded-md"></div>
                  <div className="w-10 h-10 bg-white/20 rounded-full"></div>
                  <div className="h-5 w-12 bg-white/20 rounded-md"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DailyForecastSkeleton() {
  return (
    <div className="relative bg-white aspect-square w-full h-full p-4 shadow-lg border border-gray-100 flex flex-col items-center justify-center text-center animate-pulse">
      <div className="relative z-10 space-y-2">
        <div className="h-4 w-16 mx-auto bg-gray-200 rounded-md"></div>
        <div className="h-3 w-20 mx-auto bg-gray-200 rounded-md"></div>
        <div className="h-8 w-20 mx-auto bg-gray-200 rounded-lg"></div>
        <div className="h-3 w-24 mx-auto bg-gray-200 rounded-md"></div>
      </div>
    </div>
  );
}

export default function Page() {
  const {
    latitude,
    longitude,
    error: locationError,
    loading: locationLoading,
  } = useGeolocation();

  const {
    forecast,
    isLoading: weatherLoading,
    error: weatherError,
  } = useForecast(latitude, longitude);

  if (locationLoading) {
    return (
      <div className="min-h-screen bg-gray-50 p-0 sm:p-8">
        <h1 className="text-4xl font-extrabold mb-0 sm:mb-8 pt-8 text-gray-900 text-center animate-pulse">
          Local Weather Forecast
        </h1>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-0 shadow-xl overflow-hidden">
          <ForecastCardSkeleton />
          {[...Array(4)].map((_, index) => (
            <DailyForecastSkeleton key={index} />
          ))}
        </div>
        <p className="mt-8 text-sm text-gray-400 text-center">
          <span className="animate-pulse">
            Attempting to get your location...
          </span>
        </p>
      </div>
    );
  }

  if (locationError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="text-center p-8 bg-red-50 border-4 border-red-300 rounded-xl shadow-xl max-w-lg">
          <IconForbid className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-red-700 mb-2">
            Location Access Denied
          </h2>
          <p className="text-lg text-red-600">
            **{locationError}**. To show local weather, please enable location
            services for this website.
          </p>
        </div>
      </div>
    );
  }

  if (weatherLoading || !forecast) {
    return (
      <div className="min-h-screen bg-gray-50 p-0 sm:p-8">
        <h1 className="text-4xl font-extrabold mb-0 sm:mb-8 pt-8 text-gray-900 text-center animate-pulse">
          Local Weather Forecast
        </h1>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-0 shadow-xl overflow-hidden">
          <ForecastCardSkeleton />
          {[...Array(4)].map((_, index) => (
            <DailyForecastSkeleton key={index} />
          ))}
        </div>
        <p className="mt-8 text-sm text-gray-400 text-center">
          Fetching weather for {latitude}, {longitude}...
        </p>
      </div>
    );
  }

  if (weatherError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="text-center p-8 bg-yellow-50 border-4 border-yellow-300 rounded-xl shadow-xl max-w-lg">
          <IconAlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-yellow-700 mb-2">
            Weather Data Unavailable
          </h2>
          <p className="text-lg text-yellow-600">
            **Could not fetch forecast**. This might be due to a server issue or
            an invalid API key. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const currentForecast = forecast.list[0];
  const nextThreeHourlyForecasts = forecast.list.slice(1, 4);
  const nextFourDailyForecasts = getDailyForecasts(forecast.list);

  return (
    <div className="min-h-screen bg-gray-50 p-0 sm:p-8">
      <h1 className="text-4xl font-extrabold mb-0 sm:mb-8 pt-8 text-gray-900 text-center">
        Local Weather Forecast
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-0 shadow-xl overflow-hidden">
        <div className="relative bg-linear-to-br from-indigo-600 to-indigo-800 text-white p-8 rounded-none shadow-2xl col-span-full overflow-hidden min-h-[250px] flex items-stretch">
          <div className="relative z-10 flex w-full">
            <div className="flex-1">
              <h2 className="text-3xl font-bold flex items-center mb-2">
                <IconMapPinFilled className="mr-2" />
                {forecast.city.name}, {forecast.city.country}
              </h2>
              <p className="text-8xl font-extrabold leading-none mt-4">
                {Math.round(currentForecast.main.temp)}°C
              </p>
              <p className="text-2xl font-semibold capitalize mt-2">
                {currentForecast.weather[0].description}
              </p>
              <p className="text-lg opacity-75 mt-1">
                Feels like {Math.round(currentForecast.main.feels_like)}°C
              </p>
            </div>

            <div className="flex-none flex items-center justify-end">
              {nextThreeHourlyForecasts.length > 0 && (
                <div className="bg-white/10 p-4 rounded-lg ml-6">
                  <div className="flex flex-row space-x-4">
                    {nextThreeHourlyForecasts.map(function (item) {
                      const time = new Date(item.dt_txt).toLocaleTimeString(
                        [],
                        { hour: "2-digit", minute: "2-digit" }
                      );
                      const iconUrl = getWeatherIconUrl(
                        item.weather[0].icon,
                        "@2x"
                      );

                      return (
                        <div
                          key={item.dt}
                          className="flex flex-col items-center text-center w-20"
                        >
                          <span className="font-medium text-sm">{time}</span>
                          {/* Jeg gad sku ikke at prøve at finde den rigtige domæne til billederne så jeg bruger bare img i stedet for <Image /> */}
                          <img
                            src={iconUrl}
                            alt=""
                            className="w-10 h-10 my-0 filter drop-shadow-md"
                          />
                          <span className="font-bold text-lg">
                            {Math.round(item.main.temp)}°C
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {nextFourDailyForecasts.length > 0 ? (
          nextFourDailyForecasts.map(function (forecast) {
            return (
              <div
                key={forecast.dt}
                className="relative bg-white aspect-square w-full h-full p-4 rounded-none shadow-lg border border-gray-100 flex flex-col items-center justify-center text-center overflow-hidden transition duration-300 hover:shadow-xl hover:bg-gray-50"
              >
                <div className="relative z-10">
                  <p className="text-base font-semibold text-indigo-700">
                    {new Date(forecast.dt_txt).toLocaleDateString([], {
                      weekday: "short",
                    })}
                  </p>
                  <p className="text-xs text-gray-500 mb-1">
                    {new Date(forecast.dt_txt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="text-3xl font-bold text-gray-800">
                    {Math.round(forecast.main.temp)}°C
                  </p>
                  <p className="text-xs text-gray-500 capitalize mt-1">
                    {forecast.weather[0].description}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="col-span-full text-center text-gray-500 bg-white p-4">
            No daily forecast summary available.
          </p>
        )}
      </div>

      <p className="mt-8 text-sm text-gray-400 text-center">
        Data provided by OpenWeatherMap for{" "}
        <span className="font-bold">{forecast.city.name}</span>
      </p>
    </div>
  );
}
