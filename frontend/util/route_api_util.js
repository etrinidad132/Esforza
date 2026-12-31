import { request } from "./api";

export const receiveRoutes = () => request("GET", "/api/routes");
export const receiveRoute = (id) => request("GET", `/api/routes/${id}`);
export const createRoute = (route) => request("POST", "/api/routes", { route });
export const updateRoute = (route) => request("PATCH", `/api/routes/${route.id}`, { route });
export const destroyRoute = (id) => request("DELETE", `/api/routes/${id}`);
