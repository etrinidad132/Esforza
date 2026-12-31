import { request } from "./api";

export const fetchUser = (id) => request("GET", `/api/users/${id}`);
export const updateUser = (user) => request("PATCH", `/api/users/${user.id}`, { user });
