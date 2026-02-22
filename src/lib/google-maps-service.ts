import { Loader } from '@googlemaps/js-api-loader';

let mapsLoaded = false;
let loader: Loader | null = null;

export interface GoogleRoute {
  distance: number;
  duration: number;
  polylinePoints: Array<{ lat: number; lng: number }>;
  steps: Array<{
    instruction: string;
    distance: number;
    duration: number;
  }>;
  startAddress: string;
  endAddress: string;
}

// Initialize Google Maps API
export async function initializeGoogleMaps(): Promise<void> {
  if (mapsLoaded) return;

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  
  if (!apiKey) {
    console.warn('[v0] Google Maps API key not configured');
    return;
  }

  loader = new Loader({
    apiKey: apiKey,
    version: 'weekly',
    libraries: ['routes', 'maps']
  });

  try {
    await loader.load();
    mapsLoaded = true;
  } catch (error) {
    console.error('[v0] Failed to load Google Maps:', error);
  }
}

// Get routes from Google Maps API
export async function getGoogleRoutes(
  startLat: number,
  startLng: number,
  endLat: number,
  endLng: number
): Promise<GoogleRoute[]> {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  
  // If no API key, generate mock routes based on coordinates
  if (!apiKey) {
    console.warn('[v0] Google Maps API key not found, using mock routes');
    return generateMockRoutes(startLat, startLng, endLat, endLng);
  }

  try {
    // Use REST API instead of client library
    const origin = `${startLat},${startLng}`;
    const destination = `${endLat},${endLng}`;
    
    const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${destination}&alternatives=true&key=${apiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    const routes: GoogleRoute[] = [];
    
    if (data.routes && Array.isArray(data.routes)) {
      for (const route of data.routes) {
        if (route.legs && route.legs.length > 0) {
          const leg = route.legs[0];
          
          // Decode polyline
          const polylinePoints: Array<{ lat: number; lng: number }> = [];
          if (route.overview_polyline && route.overview_polyline.points) {
            polylinePoints.push(...decodePolyline(route.overview_polyline.points));
          }

          const steps = (leg.steps || []).map((step: any) => ({
            instruction: step.html_instructions ? stripHtmlTags(step.html_instructions) : '',
            distance: step.distance?.value || 0,
            duration: step.duration?.value || 0
          }));

          routes.push({
            distance: leg.distance?.value || 0,
            duration: leg.duration?.value || 0,
            polylinePoints,
            steps,
            startAddress: leg.start_address || '',
            endAddress: leg.end_address || ''
          });
        }
      }
    }

    return routes;
  } catch (error) {
    console.error('[v0] Error getting routes from Google Maps:', error);
    return generateMockRoutes(startLat, startLng, endLat, endLng);
  }
}

// Generate mock routes when API is not available
function generateMockRoutes(
  startLat: number,
  startLng: number,
  endLat: number,
  endLng: number
): GoogleRoute[] {
  const distance1 = Math.round(Math.sqrt(Math.pow(endLat - startLat, 2) + Math.pow(endLng - startLng, 2)) * 100000);
  const distance2 = Math.round(distance1 * 1.2);
  const distance3 = Math.round(distance1 * 1.4);
  
  return [
    {
      distance: distance1,
      duration: Math.round(distance1 / 60),
      polylinePoints: [
        { lat: startLat, lng: startLng },
        { lat: (startLat + endLat) / 2, lng: (startLng + endLng) / 2 },
        { lat: endLat, lng: endLng }
      ],
      steps: [
        { instruction: 'Head towards destination', distance: distance1, duration: Math.round(distance1 / 60) }
      ],
      startAddress: 'Start Location',
      endAddress: 'End Location'
    },
    {
      distance: distance2,
      duration: Math.round(distance2 / 60),
      polylinePoints: [
        { lat: startLat, lng: startLng },
        { lat: startLat + 0.1, lng: startLng + 0.1 },
        { lat: (startLat + endLat) / 2, lng: (startLng + endLng) / 2 },
        { lat: endLat, lng: endLng }
      ],
      steps: [
        { instruction: 'Take alternate route', distance: distance2, duration: Math.round(distance2 / 60) }
      ],
      startAddress: 'Start Location',
      endAddress: 'End Location'
    },
    {
      distance: distance3,
      duration: Math.round(distance3 / 60),
      polylinePoints: [
        { lat: startLat, lng: startLng },
        { lat: startLat - 0.1, lng: startLng - 0.1 },
        { lat: (startLat + endLat) / 2, lng: (startLng + endLng) / 2 },
        { lat: endLat, lng: endLng }
      ],
      steps: [
        { instruction: 'Take scenic route', distance: distance3, duration: Math.round(distance3 / 60) }
      ],
      startAddress: 'Start Location',
      endAddress: 'End Location'
    }
  ];
}

// Strip HTML tags from directions
function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

// Decode polyline (simplified version)
function decodePolyline(encoded: string): Array<{ lat: number; lng: number }> {
  const points: Array<{ lat: number; lng: number }> = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let result = 0;
    let shift = 0;

    let byte = 0;
    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlat = (result & 1) ? ~(result >> 1) : result >> 1;
    lat += dlat;

    result = 0;
    shift = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlng = (result & 1) ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push({
      lat: lat / 1e5,
      lng: lng / 1e5
    });
  }

  return points;
}

// Type definitions for Google Maps (simplified)
declare global {
  interface Window {
    google?: {
      maps: {
        DirectionsService: any;
        LatLng: any;
        TravelMode: {
          DRIVING: string;
        };
      };
    };
  }
}
