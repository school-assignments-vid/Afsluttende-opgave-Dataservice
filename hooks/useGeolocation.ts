import { useState, useEffect } from "react";
import { LocationState } from "../interfaces/weather";

export function useGeolocation(): LocationState {
  const [location, setLocation] = useState<LocationState>({
    latitude: null,
    longitude: null,
    error: null,
    loading: true,
  });

  useEffect(function () {
    function onSuccess(position: GeolocationPosition): void {
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        error: null,
        loading: false,
      });
    }

    function onError(err: GeolocationPositionError): void {
      let errorMessage = "An unknown error occurred.";
      switch (err.code) {
        case err.PERMISSION_DENIED:
          errorMessage = "User denied Geolocation access.";
          break;
        case err.POSITION_UNAVAILABLE:
          errorMessage = "Location information is unavailable.";
          break;
        case err.TIMEOUT:
          errorMessage = "Request to get location timed out.";
          break;
      }
      setLocation({
        latitude: null,
        longitude: null,
        error: errorMessage,
        loading: false,
      });
    }

    if (!navigator.geolocation) {
      setLocation(function (prev) {
        return {
          ...prev,
          error: "Geolocation is not supported by this browser.",
          loading: false,
        };
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(onSuccess, onError, {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    });
  }, []);

  return location;
}
