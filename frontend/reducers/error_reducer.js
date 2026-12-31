import { combineReducers } from "redux";
import sessionErrorsReducer from "./session_errors_reducer";
import routeErrorsReducer from "./route_errors_reducer";
import workoutErrorsReducer from "./workout_errors_reducer";
import locationErrorsReducer from "./location_errors_reducer"

export default combineReducers({
    session: sessionErrorsReducer,
    routes: routeErrorsReducer,
    workouts: workoutErrorsReducer,
    locations: locationErrorsReducer 
})