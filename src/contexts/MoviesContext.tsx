import { createContext } from "react";
import type { IMovie } from "../Interfaces";

export interface MoviesContextProps {
  movies: IMovie[];
  setMovies: React.Dispatch<React.SetStateAction<IMovie[]>>;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  handleClose:()=> void;
  handleShow:()=>void
}

export const MoviesContext = createContext<MoviesContextProps | null>(null);
