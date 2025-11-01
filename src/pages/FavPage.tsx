import { useSelector } from "react-redux";
import type { RootState } from "../redux/Store";
import Movie from "../component/Movie";

const FavPage = () => {
  const { Movies } = useSelector((state: RootState) => state.favorite);

  return (
<div className="container-lg my-4 shadow-lg p-5 rounded">
  <div className="row g-4">
    {Movies.length > 0 ? (
      Movies.map((mo) => (
        <div className="col-12 col-md-4 col-lg-3">
          <Movie movie={mo} key={mo.id} mode="fav" />
        </div>
      ))
    ) : (
      <div className="d-flex justify-content-center align-items-center w-100">
        <h1 className="text-capitalize">no fav movies yet.....</h1>
      </div>
    )}
  </div>
</div>

  );
};

export default FavPage;
