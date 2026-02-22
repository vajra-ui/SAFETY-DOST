// Geolocation service for detecting user's current location
import { allNodes } from './india-roads';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  accuracy: number;
}

export interface LocationWithName extends LocationCoordinates {
  nearestCity: string;
  distance: number;
}

export interface GeolocationPermission {
  status: 'granted' | 'denied' | 'prompt' | 'unknown';
}

let watchId: number | null = null;
let locationCallback: ((loc: LocationWithName) => void) | null = null;

// Calculate distance between two coordinates in km
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Find nearest city/location based on coordinates
export function getNearestCity(lat: number, lng: number): { city: string; distance: number } {
  let nearestCity = { name: 'Unknown Location', distance: Infinity };

  for (const node of allNodes) {
    const distance = calculateDistance(lat, lng, node.lat, node.lng);
    if (distance < nearestCity.distance) {
      nearestCity = { name: node.name, distance };
    }
  }

  return { city: nearestCity.name, distance: nearestCity.distance };
}

// Request one-time location permission and get current location
export async function requestCurrentLocation(): Promise<LocationWithName | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      console.warn('Geolocation not supported');
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const { city, distance } = getNearestCity(latitude, longitude);
        resolve({ lat: latitude, lng: longitude, accuracy: accuracy || 0, nearestCity: city, distance });
      },
      (error) => {
        console.warn('Geolocation error:', error);
        resolve(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
}

// Start watching user's location for real-time updates
export function startLocationTracking(
  callback: (location: LocationWithName) => void,
  onError?: (error: string) => void
): (() => void) {
  if (!navigator.geolocation) {
    onError?.('Geolocation not supported');
    return () => {};
  }

  locationCallback = callback;

  watchId = navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      const { city, distance } = getNearestCity(latitude, longitude);
      callback({ lat: latitude, lng: longitude, accuracy: accuracy || 0, nearestCity: city, distance });
    },
    (error) => {
      onError?.(error.message);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 1000, // Update every 1 second max
    }
  );

  // Return cleanup function
  return () => {
    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      watchId = null;
      locationCallback = null;
    }
  };
}

// Stop location tracking
export function stopLocationTracking() {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
    locationCallback = null;
  }
}

// Find nearest node from given coordinates
export function findNearestNode(lat: number, lng: number) {
  // Import moved to route-finder.ts
  return null;
}



// Check if geolocation permission is available
export async function checkGeolocationPermission(): Promise<GeolocationPermission> {
  if (!navigator.geolocation) {
    return { status: 'unknown' };
  }

  if (!navigator.permissions) {
    return { status: 'prompt' };
  }

  try {
    const permission = await navigator.permissions.query({ name: 'geolocation' });
    return { status: permission.state as 'granted' | 'denied' | 'prompt' };
  } catch {
    return { status: 'prompt' };
  }
}

// Mock fallback location (Bengaluru center for demo purposes)
export function getMockDefaultLocation(): LocationCoordinates {
  return {
    lat: 12.9716,
    lng: 77.5946,
    accuracy: 50,
  };
}
