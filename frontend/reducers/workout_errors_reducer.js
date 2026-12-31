import {
  RECEIVE_WORKOUT,
  RECEIVE_WORKOUT_ERROR,
  RECEIVE_WORKOUT_CRUD_ERRORS,
} from "../actions/workout_actions";
import { CLEAR_ERRORS } from "../actions/error_actions";

const workoutErrorsReducer = (state = [], action) => {
  switch (action.type) {
    case RECEIVE_WORKOUT_ERROR:
      return [action.error];
    case RECEIVE_WORKOUT_CRUD_ERRORS:
      return action.errors;
    case RECEIVE_WORKOUT:
    case CLEAR_ERRORS:
      return [];
    default:
      return state;
  }
};

export default workoutErrorsReducer;
