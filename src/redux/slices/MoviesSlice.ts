import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { IMovie } from "../../Interfaces";
import { fetchAllMovies, AddMovie, DeleteMovie, UpdateMovie } from "../../func";

export interface moviesState {
  Movies: IMovie[];
  clickedMovie: IMovie | null;
  filteredMovies: IMovie[];
}

const initialState: moviesState = {
  Movies: [],
  clickedMovie: null,
  filteredMovies: [],
};

// Async Thunks
export const getAllMovies = createAsyncThunk(
  "movies/getAllMovies",
  async () => {
    return await fetchAllMovies();
  }
);

export const addMovie = createAsyncThunk(
  "movies/addMovie",
  async (movie: IMovie) => {
    return await AddMovie(movie);
  }
);

export const deleteMovie = createAsyncThunk(
  "movies/deleteMovie",
  async (movieId: string) => {
    await DeleteMovie(movieId);
    return movieId;
  }
);

export const updateMovie = createAsyncThunk(
  "movies/updateMovie",
  async (movie: IMovie) => {
    return await UpdateMovie(movie);
  }
);

export const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    setClickedMovie: (state, action: PayloadAction<IMovie | null>) => {
      state.clickedMovie = action.payload;
    },
    setFilteredMovie: (state, action: PayloadAction<string>) => {
      const searchTerm = action.payload.toLowerCase();
      state.filteredMovies = state.Movies.filter((m) =>
        m.title.toLowerCase().includes(searchTerm)
      );
    },
  },

  extraReducers: (builder) => {
    builder
      // todo => Get All
      .addCase(getAllMovies.fulfilled, (state, action) => {
        state.Movies = action.payload;
        state.filteredMovies = action.payload;
      })
      // todo => Add
      .addCase(addMovie.fulfilled, (state, action) => {
        state.Movies.unshift(action.payload);
        state.filteredMovies.unshift(action.payload);
      })
      // todo => Delete
      .addCase(deleteMovie.fulfilled, (state, action) => {
        state.Movies = state.Movies.filter((m) => m.id !== action.payload);
        state.filteredMovies = state.filteredMovies.filter(
          (m) => m.id !== action.payload
        );
      })
      // todo => Update
      .addCase(updateMovie.fulfilled, (state, action) => {
        state.Movies = state.Movies.map((m) =>
          m.id === action.payload.id ? action.payload : m
        );
        state.filteredMovies = state.filteredMovies.map((m) =>
          m.id === action.payload.id ? action.payload : m
        );
      });
  },
});

export const { setClickedMovie, setFilteredMovie } = moviesSlice.actions;
export default moviesSlice.reducer;
