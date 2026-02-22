import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTraffic } from "@/hooks/useTraffic";
import {
  getAllSafetyScores,
  getSegmentSafetyScore,
  safetyColor,
} from "@/lib/safety-engine";
import { allSegments } from "@/lib/india-roads";
import {
  startLocationTracking,
  type LocationWithName,
} from "@/lib/geolocation-service";

function congestionColor(level: number): string {
  if (level < 0.3) return "#22c55e";
  if (level < 0.5) return "#84cc16";
  if (level < 0.65) return "#eab308";
  if (level < 0.8) return "#f97316";
  return "#ef4444";
}

interface TrafficMapProps {
  onSegmentClick?: (id: string) => void;
  className?: string;
  viewMode?: string;
}

export default function TrafficMap({
  onSegmentClick,
  className,
  viewMode,
}: TrafficMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const polylinesRef = useRef<Map<string, L.Polyline>>(new Map());
  const { states } = useTraffic();
  const [userLocation, setUserLocation] =
    useState<LocationWithName | null>(null);

  const isSafetyView = viewMode === "safety";

  /* ---------------- LOCATION TRACKING ---------------- */
  useEffect(() => {
    const cleanup = startLocationTracking(
      (location) => setUserLocation(location),
      (err) => console.warn("Location error:", err)
    );
    return cleanup;
  }, []);

  /* ---------------- INITIALIZE MAP ---------------- */
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [22.5, 78.5],
      zoom: 5,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
      { attribution: "&copy; OSM" }
    ).addTo(map);

    mapRef.current = map;

    for (const seg of allSegments) {
      const positions = seg.path.map(
        (p) => [p[0], p[1]] as L.LatLngExpression
      );

      const line = L.polyline(positions, {
        color: "#22c55e",
        weight: 4,
        opacity: 0.8,
      }).addTo(map);

      line.on("click", () => {
        onSegmentClick?.(seg.id);
      });

      polylinesRef.current.set(seg.id, line);
    }

    return () => {
      map.remove();
      mapRef.current = null;
      polylinesRef.current.clear();
    };
  }, []);

  /* ---------------- AUTO RESIZE FIX (BEST SOLUTION) ---------------- */
  useEffect(() => {
    if (!containerRef.current || !mapRef.current) return;

    const map = mapRef.current;

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
    });

    observer.observe(containerRef.current);

    // Initial fix after mount
    setTimeout(() => {
      map.invalidateSize();
    }, 300);

    return () => observer.disconnect();
  }, []);

  /* ---------------- UPDATE USER MARKER ---------------- */
  useEffect(() => {
    if (!mapRef.current || !userLocation) return;

    const map = mapRef.current;

    const marker = L.circleMarker(
      [userLocation.lat, userLocation.lng],
      {
        radius: 8,
        color: "#338fff",
        fillColor: "#338fff",
        fillOpacity: 0.8,
      }
    ).addTo(map);

    map.flyTo([userLocation.lat, userLocation.lng], 10, {
      duration: 1,
    });

    return () => {
      map.removeLayer(marker);
    };
  }, [userLocation]);

  /* ---------------- UPDATE ROAD STYLES ---------------- */
  useEffect(() => {
    for (const seg of allSegments) {
      const line = polylinesRef.current.get(seg.id);
      if (!line) continue;

      if (isSafetyView) {
        const safety = getSegmentSafetyScore(seg.id);
        const color = safetyColor(safety.overall);
        line.setStyle({ color, weight: 4, opacity: 0.9 });
      } else {
        const state = states.get(seg.id);
        const congestion = state?.congestionLevel ?? 0;
        const color = congestionColor(congestion);
        line.setStyle({
          color,
          weight: 3 + congestion * 6,
          opacity: 0.7 + congestion * 0.3,
        });
      }
    }
  }, [states, isSafetyView]);

  return (
    <div className={`relative w-full h-full ${className ?? ""}`}>
      <div
        ref={containerRef}
        className="w-full h-full"
        style={{ background: "#0a0e1a" }}
      />
    </div>
  );
}