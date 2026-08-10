import { createSlice } from "@reduxjs/toolkit";
import { getEmployees, postEmployees } from "./employee.thunk";
import { act } from "react";

const initialState = {
  employees: [],
  loading: false,
  error: null,
};

const employeeSlice = createSlice({
  name: "employee",
  initialState,
  reducers: {},
  extraReducers: (builder) => { 
    // get employees
    builder.addCase(getEmployees.pending, (state) => {
      state.loading = true;
      state.error = null;
    }),
    builder.addCase(getEmployees.fulfilled, (state, action) => {
      state.loading = false;
      state.employees = action.payload;
    }),
    builder.addCase(getEmployees.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload
    })

    // post employees
    builder.addCase(postEmployees.pending, (state) => {
      state.loading = true;
      state.error = null;
    }),
    builder.addCase(postEmployees.fulfilled, (state, action) => {
      state.loading = false;
    }),
    builder.addCase(postEmployees.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload
    })
  }
})

export const {} = employeeSlice.actions
export default employeeSlice.reducer;