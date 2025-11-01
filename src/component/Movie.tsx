import { useNavigate } from "react-router-dom";
import type { IMovie } from "../Interfaces";
// import { useContext } from "react";
// import { MoviesContext } from "../contexts/MoviesContext";
// import { DeleteMovie } from "../func";
import { FaRegHeart } from "react-icons/fa";
import { IoIosHeart } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorite, removeFromFav } from "../redux/slices/FavoriteSlice";
import type { AppDispatch, RootState } from "../redux/Store";
import { deleteMovie, setClickedMovie } from "../redux/slices/MoviesSlice";

interface IProps {
  movie: IMovie;
  mode?: "full" | "preview" | "fav";
  // setClickedMovie?: (movie: IMovie) => void;
  handleShow?: () => void;
}

const Movie = ({ movie, mode = "preview", handleShow }: IProps) => {
  const { title, overview, poster_path, release_date, vote_average } = movie;
  const navigate = useNavigate();

  const imgPath = "https://image.tmdb.org/t/p/w500/";
  // const context = useContext(MoviesContext);
  // const [isFav, setIsFav] = useState<boolean>(false);

  // const { setMovies } = context!;
  // *===========================================================================================================
  // ? redux

  const dispatch = useDispatch<AppDispatch>();
  const isFav = useSelector((state: RootState) =>
    state.favorite.Movies.some((m) => m.id === movie.id)
  );


  const { isAuth , User  } = useSelector((state: RootState) => state.user);

  // const { Movies: movies } = useSelector((state: RootState) => state.movies);
  // *===========================================================================================================

  const handleDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    // const deletedMovie = await DeleteMovie(movie.id);
    // const updatedMovies = movies.filter((m) => m.id !== deletedMovie.id);
    // setMovies(updatedMovies);
    dispatch(deleteMovie(movie.id));
  };

  const handleClick = () => {
    if (mode === "full") {
      navigate(`/movies/${movie.id}`);
    }
  };

  const handleUpdate = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (handleShow) {
      handleShow();
    }
    dispatch(setClickedMovie(movie));
  };

  const handleAddToFav = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isFav) {
      dispatch(removeFromFav(movie));
    } else {
      dispatch(addToFavorite(movie));
    }
  };
  const clickClass = mode === "full" ? "movie-hover" : "";
  const favColor = isFav ? "text-danger" : "text-white";

  return (
    <>
      <div
        className={`card movie-card shadow-sm border-0 ${clickClass} position-relative`}
        onClick={handleClick}
      >
        <img
          src={
            poster_path.includes("https") ? poster_path : imgPath + poster_path
          }
          className="card-img-top "
          alt={title}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <h6 className="text-muted">{release_date}</h6>
          <p className="card-text small">{overview}</p>
          <span className="badge bg-primary align-self-start">
            ⭐ {vote_average}
          </span>

          {mode === "full" && isAuth && (
            <div className="my-3 d-flex justify-content-evenly gap-3">
              <button className="btn btn-success w-50" onClick={handleUpdate}>
                Update
              </button>
              <button className="btn btn-danger w-50" onClick={handleDelete}>
                Delete
              </button>
            </div>
          )}

          {mode === "full" && User?.role !== "admin" && (
            <button
              className={`position-absolute bg-transparent border-0 ${favColor} fs-3 `}
              style={{ top: 0, right: 0 }}
              onClick={handleAddToFav}
            >
              {isFav ? <IoIosHeart /> : <FaRegHeart />}
            </button>
          )}

          {mode === "fav" &&  (
            <button className="btn btn-danger mt-2" onClick={handleAddToFav}>
              Remove
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Movie;
