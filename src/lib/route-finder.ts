// Route finder service - finds multiple safe routes between any two nodes in India
import { allSegments, allNodes } from './india-roads';
import { getSegmentSafetyScore } from './safety-engine';
import type { RoadNode } from './bengaluru-roads';

export interface RouteOption {
  segmentIds: string[];
  segmentNames: string[];
  totalDistance: number;
  estimatedTime: number;
  avgSafetyScore: number;
  safetyGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  recommendation: string;
}

// BFS for finding multiple paths between two nodes
function findMultiplePaths(
  startId: string,
  endId: string,
  maxPaths: number = 5
): string[][] {
  const paths: string[][] = [];
  const queue: { nodeId: string; path: string[]; visited: Set<string> }[] = [
    { nodeId: startId, path: [], visited: new Set([startId]) }
  ];

  while (queue.length > 0 && paths.length < maxPaths) {
    const { nodeId, path, visited } = queue.shift()!;

    if (path.length > 6) continue; // Limit path length to prevent infinite loops

    // Find all segments connected to this node
    const connectedSegs = allSegments.filter(
      seg => (seg.from === nodeId || seg.to === nodeId) && !path.includes(seg.id)
    );

    for (const seg of connectedSegs) {
      const nextNode = seg.from === nodeId ? seg.to : seg.from;

      if (nextNode === endId) {
        // Found a complete path
        paths.push([...path, seg.id]);
      } else if (!visited.has(nextNode)) {
        // Continue searching
        const newVisited = new Set(visited);
        newVisited.add(nextNode);
        queue.push({
          nodeId: nextNode,
          path: [...path, seg.id],
          visited: newVisited,
        });
      }
    }
  }

  return paths.length > 0 ? paths : [];
}

// Find the nearest node to given coordinates
export function findNearestNode(lat: number, lng: number): RoadNode | null {
  let nearest: RoadNode | null = null;
  let minDist = Infinity;

  for (const node of allNodes) {
    const dlat = node.lat - lat;
    const dlng = node.lng - lng;
    const dist = dlat * dlat + dlng * dlng;
    if (dist < minDist) {
      minDist = dist;
      nearest = node;
    }
  }

  return nearest;
}

// Calculate distance between two coordinates in km
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Get all Indian cities/towns from the nodes database
export function getAllIndianCities(): RoadNode[] {
  return allNodes.sort((a, b) => a.name.localeCompare(b.name));
}

// Search cities by name with fuzzy matching
export function searchCities(query: string): RoadNode[] {
  const lowerQuery = query.toLowerCase().trim();
  if (lowerQuery.length === 0) return [];

  // First filter: partial name match
  const results = allNodes
    .filter(node => node.name.toLowerCase().includes(lowerQuery))
    .sort((a, b) => {
      // Prioritize exact prefix matches
      const aStartsWith = a.name.toLowerCase().startsWith(lowerQuery);
      const bStartsWith = b.name.toLowerCase().startsWith(lowerQuery);
      if (aStartsWith !== bStartsWith) return aStartsWith ? -1 : 1;
      // Then sort by name length (shorter = more relevant)
      return a.name.length - b.name.length;
    });

  return results.slice(0, 10); // Return top 10 matches
}

// Find multiple route options between two locations
export function findRouteOptions(
  startNodeId: string,
  endNodeId: string
): RouteOption[] {
  const startNode = allNodes.find(n => n.id === startNodeId);
  const endNode = allNodes.find(n => n.id === endNodeId);

  if (!startNode || !endNode) return [];

  const paths = findMultiplePaths(startNodeId, endNodeId);
  if (paths.length === 0) return [];

  const routeOptions: RouteOption[] = [];

  for (const segmentIds of paths) {
    if (segmentIds.length === 0) continue;

    const segments = segmentIds
      .map(id => allSegments.find(s => s.id === id))
      .filter((s): s is typeof s & {} => !!s);

    if (segments.length !== segmentIds.length) continue;

    const segmentNames = segments.map(s => s.name);
    
    // Calculate distance: use segment path length * ~0.8 km per coordinate pair
    const totalDistance = segments.reduce((sum, seg) => {
      return sum + (seg.path.length - 1) * 0.8;
    }, 0);
    
    const estimatedTime = Math.round(totalDistance / 40 * 60); // 40 km/h average

    // Calculate average safety score
    const safetyScores = segments.map(seg => {
      const score = getSegmentSafetyScore(seg.id);
      return score.overall;
    });

    const avgSafetyScore = Math.round(
      safetyScores.reduce((a, b) => a + b, 0) / safetyScores.length
    );

    // Determine grade and risk level
    const safetyGrade: RouteOption['safetyGrade'] =
      avgSafetyScore >= 80
        ? 'A'
        : avgSafetyScore >= 65
          ? 'B'
          : avgSafetyScore >= 50
            ? 'C'
            : avgSafetyScore >= 35
              ? 'D'
              : 'F';

    const riskLevel: RouteOption['riskLevel'] =
      avgSafetyScore >= 75
        ? 'low'
        : avgSafetyScore >= 55
          ? 'medium'
          : avgSafetyScore >= 35
            ? 'high'
            : 'critical';

    const recommendation =
      avgSafetyScore >= 80
        ? '✅ Very safe route - recommended'
        : avgSafetyScore >= 65
          ? '⚠️ Generally safe - stay alert'
          : avgSafetyScore >= 50
            ? '⚠️ Moderate safety - take precautions'
            : avgSafetyScore >= 35
              ? '❌ High risk - avoid if possible'
              : '❌ Critical risk - alternative routes recommended';

    routeOptions.push({
      segmentIds,
      segmentNames,
      totalDistance: Math.round(totalDistance * 10) / 10,
      estimatedTime,
      avgSafetyScore,
      safetyGrade,
      riskLevel,
      recommendation,
    });
  }

  // Sort by safety score (highest first)
  routeOptions.sort((a, b) => b.avgSafetyScore - a.avgSafetyScore);

  return routeOptions.slice(0, 5); // Return top 5 safest routes
}

// Find routes between any two locations by name
export function findRoutesByName(
  startCityName: string,
  endCityName: string
): RouteOption[] {
  const lowerStartName = startCityName.toLowerCase().trim();
  const lowerEndName = endCityName.toLowerCase().trim();

  // First try exact name match, then partial
  let startNode = allNodes.find(n => n.name.toLowerCase() === lowerStartName);
  if (!startNode) {
    startNode = allNodes.find(n =>
      n.name.toLowerCase().includes(lowerStartName) ||
      lowerStartName.includes(n.name.toLowerCase())
    );
  }

  let endNode = allNodes.find(n => n.name.toLowerCase() === lowerEndName);
  if (!endNode) {
    endNode = allNodes.find(n =>
      n.name.toLowerCase().includes(lowerEndName) ||
      lowerEndName.includes(n.name.toLowerCase())
    );
  }

  if (!startNode || !endNode || startNode.id === endNode.id) {
    return [];
  }

  return findRouteOptions(startNode.id, endNode.id);
}


