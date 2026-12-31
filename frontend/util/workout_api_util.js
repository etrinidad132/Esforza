import { request } from "./api";

export const receiveWorkouts = () => request("GET", "/api/workouts");
export const receiveWorkout = (id) => request("GET", `/api/workouts/${id}`);
export const createWorkout = (workout) => request("POST", "/api/workouts", { workout });
export const updateWorkout = (workout) => request("PATCH", `/api/workouts/${workout.id}`, { workout });
export const destroyWorkout = (id) => request("DELETE", `/api/workouts/${id}`);
