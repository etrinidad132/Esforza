const METERS_PER_MILE = 1609.34;
const FEET_PER_METER = 3.28084;
const ELEVATION_POINTS = 100;

// Google allows 25 stops between the start and the end
export const MAX_POINTS = 27;

// The Google script only loads when GOOGLE_MAPS_KEY is set.
export const mapsReady = () => Boolean(window.google?.maps?.Map);

// Thumbnails are saved without a key, so the key can change at any time.
export const thumbnailUrl = (url) =>
  window.mapsKey ? `${url}&key=${window.mapsKey}` : null;

export const createMap = (element, zoom) =>
  new google.maps.Map(element, {
    zoom,
    center: { lat: 40.7362791, lng: -73.9941211 }, // App Academy, NYC
  });

export const createMarker = (map, position) =>
  new google.maps.Marker({ map, position });

// Asks Google for the best cycling route through a list of { lat, lng } points
export const findRoute = async (points) => {
  const { Route } = await google.maps.importLibrary("routes");
  const { routes } = await Route.computeRoutes({
    origin: points[0],
    destination: points[points.length - 1],
    intermediates: points.slice(1, -1).map((location) => ({ location })),
    travelMode: "BICYCLING",
    fields: ["path", "distanceMeters", "viewport"],
  });
  if (!routes?.length) throw new Error("No route found");
  return routes[0];
};

// Draws a route and returns its lines, so they can be removed later
export const drawLines = (map, route) => {
  const lines = route.createPolylines();
  lines.forEach((line) => line.setMap(map));
  if (route.viewport) map.fitBounds(route.viewport);
  return lines;
};

export const routeMiles = (route) => route.distanceMeters / METERS_PER_MILE;

const toPoint = ({ lat, lng }) => ({ lat, lng });

// Total climb in feet, measured along the route itself
export const routeClimb = async (route) => {
  const step = Math.max(1, Math.ceil(route.path.length / ELEVATION_POINTS));
  const path = route.path
    .filter((_, index) => index % step === 0 || index === route.path.length - 1)
    .map(toPoint);

  const { results } = await new google.maps.ElevationService().getElevationAlongPath({
    path,
    samples: ELEVATION_POINTS,
  });

  const meters = results.reduce(
    (total, { elevation }, index) =>
      index === 0 ? 0 : total + Math.max(0, elevation - results[index - 1].elevation),
    0
  );
  return Math.round(meters * FEET_PER_METER);
};

export const routeThumbnail = async (route) => {
  const { encoding } = await google.maps.importLibrary("geometry");
  const path = route.path.map(toPoint);
  const start = path[0];
  const end = path[path.length - 1];
  const line = encodeURIComponent(encoding.encodePath(path));

  return (
    "https://maps.googleapis.com/maps/api/staticmap?size=300x180" +
    `&markers=label:S%7C${start.lat},${start.lng}` +
    `&markers=label:E%7C${end.lat},${end.lng}` +
    `&path=color:0x000033ff%7Cweight:2%7Cenc:${line}`
  );
};
