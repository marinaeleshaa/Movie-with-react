import { useEffect, useState } from "react";
import Movie from "./Movie";
import { IoMdArrowDroprightCircle } from "react-icons/io";
import { IoMdArrowDropleftCircle } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/Store";
import { getAllMovies } from "../redux/slices/MoviesSlice";

const SlideShow = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  // *==========================================================
  // !redux

  const { Movies: movies } = useSelector((state: RootState) => state.movies);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getAllMovies());
  }, [dispatch]);
  // *==========================================================

  const getPrevIdx = () =>
    setCurrentIdx((i) => (i - 3 + movies.length) % movies.length);
  const getNextIdx = () => setCurrentIdx((i) => (i + 3) % movies.length);

  const visibleMovies = movies.slice(currentIdx, currentIdx + 3);
  if (visibleMovies.length < 3 && movies.length > 0) {
    visibleMovies.push(...movies.slice(0, 3 - visibleMovies.length));
  }

  return (
    <div className="container-lg  " style={{ margin: "100px auto" }}>
      <div className="  d-flex justify-content-evenly align-items-center">
        <button
          onClick={getPrevIdx}
          style={{
            background: "none",
            border: "none",
            fontSize: "3rem",
            color: "#0d6efd",
            cursor: "pointer",
          }}
        >
          <IoMdArrowDropleftCircle />
        </button>
        <div className="d-flex gap-4 justify-content-center align-items-center ">
          {visibleMovies.map((movie) => (
            <div key={movie.id} className="col-12 col-md-4 col-lg-3">
              <Movie movie={movie} mode="preview" />
            </div>
          ))}
        </div>
        <button
          onClick={getNextIdx}
          style={{
            background: "none",
            border: "none",
            fontSize: "3rem",
            color: "#0d6efd",
            cursor: "pointer",
          }}
        >
          <IoMdArrowDroprightCircle />
        </button>
      </div>
    </div>
  );
};
export default SlideShow;
