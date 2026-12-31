import { request } from "./api";

export const login = (user) => request("POST", "/api/session", { user });
export const signup = (user) => request("POST", "/api/users", { user });
export const logout = () => request("DELETE", "/api/session");
