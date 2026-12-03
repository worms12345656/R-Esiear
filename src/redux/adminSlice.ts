import { createSlice } from "@reduxjs/toolkit";
import { AppDispatch } from "./store";
import { auth, googleprovider } from "../firebase/config";
import { signInWithPopup } from "firebase/auth";
import { DEFAULT_USER } from "../ultils/constants";

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    user: DEFAULT_USER,
  },
  reducers: {
    addAdmin: (state, action) => {
      state.user = action.payload;
    },
    removeAdmin: (state) => {
      state.user = DEFAULT_USER;
    },
  },
});

export const { addAdmin, removeAdmin } = adminSlice.actions;

export default adminSlice.reducer;
