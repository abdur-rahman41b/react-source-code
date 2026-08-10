import { configureStore } from "@reduxjs/toolkit";
import countReducer from "./features/counterSlice";
import userReducer from "./features/user/userSlice";


const store = configureStore({
  reducer: {
    // Add your reducers here
    counter: countReducer,
    user: userReducer,
  }
})

export default store;