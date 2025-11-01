import { useCallback, useEffect, useState } from "react";
import Movie from "./Movie";
import type { IMovie } from "../Interfaces";
import { Button } from "react-bootstrap";
import AddCardForm from "./AddCardForm";
// import { MoviesContext } from "../contexts/MoviesContext";
// import { AddMovie } from "../func";
import { v4 as uuid } from "uuid";
import UpdateCardForm from "./UpdateCardForm";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/Store";
import {
  addMovie,
  getAllMovies,
  setClickedMovie,
  updateMovie,
} from "../redux/slices/MoviesSlice";

function Movies() {
  // const context = useContext(MoviesContext);
  const [show, setShow] = useState(false);
  const handleClose = useCallback(() => setShow(false), []);

  // const { setMovies } = context!;

  // *======================================================
  // ! redux
  const { clickedMovie, filteredMovies: movies } = useSelector(
    (state: RootState) => state.movies
  );
  const { isAuth } = useSelector((state: RootState) => state.user);

  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getAllMovies());
  }, [dispatch]);
  // *======================================================

  const handleSave = useCallback(
    (movie: IMovie) => {
      if (clickedMovie) {
        // Update movie
        // UpdateMovie(movie).then((res) => {
        //   const updatedMovies = movies.map((m) => (m.id === res.id ? res : m));
        //   setMovies(updatedMovies);
        // });
        dispatch(updateMovie(movie));
      } else {
        // Add movie
        movie.id = uuid();
        // AddMovie(movie).then((res) => {
        //   setMovies((prev: IMovie[]) => [...prev, res]);
        // });
        dispatch(addMovie(movie));
      }
    },
    [clickedMovie, dispatch]
  );

  const handleShow = () => setShow(true);

  return (
    <div className="container-lg my-4 d-flex flex-column justify-content-center align-items-center shadow-lg p-5 rounded">
      {isAuth && (
        <Button
          variant="primary"
          onClick={() => {
            dispatch(setClickedMovie(null));
            handleShow();
          }}
          className="align-self-end mb-5"
        >
          Add Card
        </Button>
      )}

      {clickedMovie ? (
        <UpdateCardForm
          handleClose={handleClose}
          onSave={handleSave}
          show={show}
          initialData={clickedMovie}
        />
      ) : (
        <AddCardForm
          show={show}
          handleClose={handleClose}
          onSave={handleSave}
        />
      )}

      <div className="row g-4">
        {movies.map((movie) => (
          <div key={movie.id} className="col-12 col-md-4 col-lg-3">
            <Movie movie={movie} mode="full" handleShow={handleShow} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
