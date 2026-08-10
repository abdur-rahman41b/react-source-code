import { combineReducers } from "redux";
import { weatherReducer } from "./weatherReducer";

// combine all reducers
const rootReducer = combineReducers({
  weatherDetails: weatherReducer,
})

export default rootReducer