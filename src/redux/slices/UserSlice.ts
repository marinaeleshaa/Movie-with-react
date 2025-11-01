import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IUser } from "../../Interfaces";

export interface userState {
  User: IUser;
  isAuth: boolean;
  isLoggedIn: boolean;
}

const initialState: userState = {
  User: {
    name: "",
    age: null,
    comment: "",
    email: "",
    password: "",
    skills: [],
    role: "user",
  },
  isAuth: false,
  isLoggedIn: false,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<IUser>) => {
      state.User = action.payload;
      state.isLoggedIn = true;
      state.isAuth = action.payload.role === "admin";
    },
    logOut: (state) => {
      state.isLoggedIn = false;
    },
  },
});

// Action creators are generated for each case reducer function
export const { addUser, logOut } = userSlice.actions;

export default userSlice.reducer;
