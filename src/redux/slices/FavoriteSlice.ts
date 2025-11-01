import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { IMovie } from "../../Interfaces";

export interface favoriteState {
  Movies: IMovie[];
}

const initialState: favoriteState = {
  Movies: [],
};

export const favoriteSlice = createSlice({
  name: "favorite",
  initialState,
  reducers: {
    addToFavorite: (state, action: PayloadAction<IMovie>) => {
      state.Movies.push(action.payload);
    },
    removeFromFav: (state, action: PayloadAction<IMovie>) => {
      state.Movies = state.Movies.filter((m) => m.id !== action.payload.id);
    },
 
  },
});

// Action creators are generated for each case reducer function
export const { addToFavorite, removeFromFav } = favoriteSlice.actions;

export default favoriteSlice.reducer;
