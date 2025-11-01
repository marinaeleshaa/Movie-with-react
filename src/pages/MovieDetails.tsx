import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { IMovie } from "../Interfaces";
import { GetMovieById } from "../func";

const MovieDetails = () => {
  const [movie, setMovie] = useState<IMovie>();
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;

    // console.log("id from URL:", id);

    GetMovieById(id)
      .then(setMovie)
      .catch((err) => {
        console.error("Error fetching movie:", err);
        setMovie(undefined);
      });
  }, [id]);
  if (!movie) return <div>Loading...</div>;

  const { overview, poster_path, release_date, vote_average, title } = movie;
  const imgPath = "https://image.tmdb.org/t/p/w500/";

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="card shadow-lg d-flex flex-row"
        style={{ width: "800px" }}
      >
        <div className="">
          <img
            src={
              poster_path?.includes("https")
                ? poster_path
                : imgPath + poster_path
            }
            className="img-fluid rounded-top h-100 "
            // width={300}
            style={{ width: 300 }}
            alt={title}
          />
        </div>
        <div className="card-body d-flex justify-content-center align-items-center" style={{ maxWidth: 500 }}>
          <div>

          <h3 className="card-title">{title}</h3>
          <p className="card-text">{overview}</p>
          <p className="text-muted mb-1">Release Date: {release_date}</p>
          <p className="fw-bold">Rating: ⭐ {vote_average}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
