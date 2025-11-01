import { createBrowserRouter, Route } from "react-router-dom";
import { createRoutesFromElements } from "react-router";
import HomePage from "./pages/HomePage";
import Movies from "./component/Movies";
import AboutPage from "./pages/AboutPage";
import MainLayout from "./pages/MainLayout";
import MoviesPage from "./pages/MoviesPage";
import MovieDetails from "./pages/MovieDetails";
import FavPage from "./pages/FavPage";
import ProtectedRouter from "./component/ProtectedRouter";

import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";

const Router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="movies" element={<MoviesPage />}>
          <Route index element={<Movies />} />
          <Route path="fav" element={<FavPage />} />
          <Route
            path=":id"
            element={
              <ProtectedRouter redirectPath="/register">
                <MovieDetails />
              </ProtectedRouter>
            }
          />
        </Route>
        <Route path="register" element={<RegisterPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route
          path=":id"
          element={
            <ProtectedRouter redirectPath="/register">
              {<ProfilePage />}
            </ProtectedRouter>
          }
        />
        {/* <Route path="profile" element={<ProfilePage />} /> */}
      </Route>
    </>
  )
);

export default Router;
