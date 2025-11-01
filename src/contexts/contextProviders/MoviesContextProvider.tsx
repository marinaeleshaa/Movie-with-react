import { useCallback, useEffect, useState, type ReactNode } from "react";
import { MoviesContext } from "../MoviesContext";
import { fetchAllMovies } from "../../func";
import type { IMovie } from "../../Interfaces";

const MoviesContextProvider = ({ children }: { children: ReactNode }) => {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [show, setShow] = useState(false);
  const handleClose = useCallback(() => setShow(false), []);
  const handleShow = () => setShow(true);

  useEffect(() => {
    fetchAllMovies().then(setMovies);
  }, []);

  return (
    <MoviesContext.Provider value={{ movies, setMovies ,show,setShow,handleClose,handleShow }}>
      {children}
    </MoviesContext.Provider>
  );
};

export default MoviesContextProvider;
