import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loggedInUser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signInSuccess: (state, action) => {
      state.loggedInUser = action.payload;
    },
    logOutSuccess: (state) => {
      state.loggedInUser = null;
    },
  },
});
// destructuring declaration
export const { signInSuccess, logOutSuccess } = authSlice.actions;

export default authSlice.reducer;
