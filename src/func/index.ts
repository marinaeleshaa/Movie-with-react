/* eslint-disable @typescript-eslint/no-unused-vars */
import axios from "axios";
import type { IMovie } from "../Interfaces";

const baseUrl = "http://localhost:3300/results";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fetchData = async (url: string): Promise<any> => {
  const response = await axios.get(url);

  return response.data;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const addData = async (url: string, movie: IMovie): Promise<any> => {
  const response = await axios.post(url, movie);
  return response.data;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const deleteById = async (url: string, movieId: string): Promise<any> => {
  const response = await axios.delete(`${url}/${movieId}`);
  return response;
};

const updateMovie = async (url: string, data: IMovie): Promise<IMovie> => {
  const response = await axios.put(`${url}/${data.id}`, data);
  return response.data;
};

// Fetch all movies -> returns an array of IMovie
export async function fetchAllMovies(): Promise<IMovie[]> {
  const response = await fetchData(baseUrl);
  return response.reverse();
}

// Fetch a movie by ID -> returns a single IMovie
export async function GetMovieById(movieId: number | string): Promise<IMovie> {
  const response = await fetchData(`${baseUrl}/${movieId}`);
  return response;
}

// Add a movie -> returns the created IMovie (with id from backend)
export async function AddMovie(movie: IMovie): Promise<IMovie> {
  const response = await addData(baseUrl, movie);
  return response;
}

export async function DeleteMovie(movieId: string): Promise<IMovie> {
  const res = await deleteById(baseUrl, movieId);
  return res.data;
}

export async function UpdateMovie(data: IMovie): Promise<IMovie> {
  const res = await updateMovie(baseUrl, data);
  return res;
}
