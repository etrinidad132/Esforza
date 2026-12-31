import { request } from "./api";

export const fetchLocations = () => request("GET", "/api/locations");
export const fetchLocation = (id) => request("GET", `/api/locations/${id}`);
export const createLocation = (location) => request("POST", "/api/locations", { location });
export const updateLocation = (location) => request("PATCH", `/api/locations/${location.id}`, { location });
export const deleteLocation = (id) => request("DELETE", `/api/locations/${id}`);
