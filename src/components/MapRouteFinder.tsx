import { useEffect, useRef, useState, useCallback } from 'react';
import { Search, MapPin, Navigation } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { allNodes } from '@/lib/india-roads';
import { findSafestRoute } from '@/lib/safety-engine';

interface RouteResult {
  from: string;
  to: string;
  distance: number;
  duration: number;
  safetyScore: number;
  riskLevel: 'low' | 'medium' | 'high';
}

export function MapRouteFinder() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const [fromSearch, setFromSearch] = useState('');
  const [toSearch, setToSearch] = useState('');
  const [fromSuggestions, setFromSuggestions] = useState<typeof allNodes>([]);
  const [toSuggestions, setToSuggestions] = useState<typeof allNodes>([]);
  const [selectedFrom, setSelectedFrom] = useState<typeof allNodes[0] | null>(null);
  const [selectedTo, setSelectedTo] = useState<typeof allNodes[0] | null>(null);
  const [routes, setRoutes] = useState<RouteResult[]>([]);
  const [loading, setLoading] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = L.map(mapContainer.current).setView([20, 78], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: 'OpenStreetMap',
      maxZoom: 19,
    }).addTo(map.current);
  }, []);

  const handleFromSearch = (value: string) => {
    setFromSearch(value);
    if (value.length > 0) {
      const matches = allNodes.filter(n =>
        n.name.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      setFromSuggestions(matches);
    } else {
      setFromSuggestions([]);
    }
  };

  const handleToSearch = (value: string) => {
    setToSearch(value);
    if (value.length > 0) {
      const matches = allNodes.filter(n =>
        n.name.toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5);
      setToSuggestions(matches);
    } else {
      setToSuggestions([]);
    }
  };

  const findRoutes = useCallback(async () => {
    if (!selectedFrom || !selectedTo || !map.current) return;

    setLoading(true);
    try {
      // Clear previous markers and routes
      map.current.eachLayer((layer) => {
        if (layer instanceof L.Marker || layer instanceof L.Polyline) {
          map.current!.removeLayer(layer);
        }
      });

      // Add start and end markers
      const startMarker = L.marker([selectedFrom.lat, selectedFrom.lng], {
        icon: L.icon({
          iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSJub25lIiBkPSJNMCAwaDI0djI0SDB6Ii8+PHBhdGggZmlsbD0iIzAwODA0MCIgZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgMThjLTQuNDEgMC04LTMuNTktOC04czMuNTktOCA4LTggOCAzLjU5IDggOC0zLjU5IDgtOCA4eiIvPjwvc3ZnPg==',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        })
      }).bindPopup(`Start: ${selectedFrom.name}`).addTo(map.current);

      const endMarker = L.marker([selectedTo.lat, selectedTo.lng], {
        icon: L.icon({
          iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSJub25lIiBkPSJNMCAwaDI0djI0SDB6Ii8+PHBhdGggZmlsbD0iIzMzMzMzMyIgZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyczQuNDggMTAgMTAgMTAgMTAtNC40OCAxMC0xMFMxNy41MiAyIDEyIDJ6bTAgMThjLTQuNDEgMC04LTMuNTktOC04czMuNTktOCA4LTggOCAzLjU5IDggOC0zLjU5IDgtOCA4eiIvPjwvc3ZnPg==',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        })
      }).bindPopup(`End: ${selectedTo.name}`).addTo(map.current);

      // Calculate routes
      const routeResults: RouteResult[] = [];
      
      // Route 1: Direct route
      const distance1 = Math.sqrt(
        Math.pow(selectedTo.lat - selectedFrom.lat, 2) +
        Math.pow(selectedTo.lng - selectedFrom.lng, 2)
      ) * 111; // Rough km conversion
      
      const safeRoutes = findSafestRoute(selectedFrom.id, selectedTo.id);
      
      if (safeRoutes.length > 0) {
        for (let i = 0; i < Math.min(3, safeRoutes.length); i++) {
          const route = safeRoutes[i];
          routeResults.push({
            from: selectedFrom.name,
            to: selectedTo.name,
            distance: route.distance,
            duration: route.estimatedTime,
            safetyScore: route.safetyScore,
            riskLevel: route.safetyScore >= 75 ? 'low' : route.safetyScore >= 55 ? 'medium' : 'high'
          });

          // Draw route polylines in different colors
          const colors = ['#22c55e', '#eab308', '#ef4444'];
          const latLngs: L.LatLngExpression[] = [];
          
          for (const segmentName of route.segmentNames) {
            const lat = selectedFrom.lat + (selectedTo.lat - selectedFrom.lat) * (i + 1) / 3;
            const lng = selectedFrom.lng + (selectedTo.lng - selectedFrom.lng) * (i + 1) / 3;
            latLngs.push([lat, lng]);
          }
          
          latLngs.unshift([selectedFrom.lat, selectedFrom.lng]);
          latLngs.push([selectedTo.lat, selectedTo.lng]);
          
          const polyline = L.polyline(latLngs, {
            color: colors[i],
            weight: 3,
            opacity: 0.7,
            dashArray: i > 0 ? '5, 5' : undefined,
          }).bindPopup(`Route ${i + 1}: Safety Score ${route.safetyScore}/100`).addTo(map.current);
        }
      }

      setRoutes(routeResults);
      
      // Fit map to bounds
      if (map.current) {
        const bounds = L.latLngBounds([
          [selectedFrom.lat, selectedFrom.lng],
          [selectedTo.lat, selectedTo.lng],
        ]);
        map.current.fitBounds(bounds, { padding: [50, 50] });
      }
    } catch (error) {
      console.error('[v0] Error finding routes:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedFrom, selectedTo]);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Search Panel */}
      <div className="panel p-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="relative">
            <label className="text-xs font-bold text-muted-foreground">FROM</label>
            <input
              type="text"
              value={fromSearch}
              onChange={(e) => handleFromSearch(e.target.value)}
              placeholder="Search location..."
              className="w-full text-xs bg-secondary/50 text-foreground border border-border rounded px-2 py-2 mt-1 focus:outline-none focus:ring-1 focus:ring-ring"
            />
            {fromSuggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded max-h-32 overflow-y-auto">
                {fromSuggestions.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => {
                      setSelectedFrom(node);
                      setFromSearch(node.name);
                      setFromSuggestions([]);
                    }}
                    className="w-full text-left px-2 py-1.5 text-xs hover:bg-primary/20 transition-colors"
                  >
                    <MapPin className="w-3 h-3 inline mr-1" />
                    {node.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <label className="text-xs font-bold text-muted-foreground">TO</label>
            <input
              type="text"
              value={toSearch}
              onChange={(e) => handleToSearch(e.target.value)}
              placeholder="Search location..."
              className="w-full text-xs bg-secondary/50 text-foreground border border-border rounded px-2 py-2 mt-1 focus:outline-none focus:ring-1 focus:ring-ring"
            />
            {toSuggestions.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-card border border-border rounded max-h-32 overflow-y-auto">
                {toSuggestions.map((node) => (
                  <button
                    key={node.id}
                    onClick={() => {
                      setSelectedTo(node);
                      setToSearch(node.name);
                      setToSuggestions([]);
                    }}
                    className="w-full text-left px-2 py-1.5 text-xs hover:bg-primary/20 transition-colors"
                  >
                    <MapPin className="w-3 h-3 inline mr-1" />
                    {node.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={findRoutes}
          disabled={!selectedFrom || !selectedTo || loading}
          className="w-full py-2 bg-primary text-primary-foreground rounded font-bold text-xs hover:bg-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Navigation className="w-4 h-4" />
          {loading ? 'Finding Routes...' : 'Find Safe Routes'}
        </button>
      </div>

      {/* Map */}
      <div
        ref={mapContainer}
        className="flex-1 rounded border border-border bg-secondary/20"
        style={{ minHeight: '400px' }}
      />

      {/* Routes List */}
      {routes.length > 0 && (
        <div className="panel p-4 space-y-2 max-h-48 overflow-y-auto">
          <h3 className="text-xs font-bold text-foreground mb-3">Available Routes</h3>
          {routes.map((route, idx) => (
            <div key={idx} className="flex items-start justify-between p-2 bg-secondary/30 rounded">
              <div className="flex-1">
                <div className="text-xs font-bold text-foreground">Route {idx + 1}</div>
                <div className="text-[10px] text-muted-foreground">{route.distance.toFixed(1)} km · ~{route.duration} min</div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-bold ${
                  route.riskLevel === 'low' ? 'text-green-500' :
                  route.riskLevel === 'medium' ? 'text-yellow-500' :
                  'text-red-500'
                }`}>
                  {route.safetyScore}/100
                </div>
                <div className="text-[9px] text-muted-foreground">{route.riskLevel.toUpperCase()}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
