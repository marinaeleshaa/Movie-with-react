import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/Store";
import { Navigate } from "react-router-dom";
import MovieDetails from "../pages/MovieDetails";

interface IProps {
  children: ReactNode;
  redirectPath: string;
}

const ProtectedRouter = ({ children, redirectPath }: IProps) => {
  //   const navigate = useNavigate();
  const { User, isLoggedIn } = useSelector((state: RootState) => state.user);
  if (children === <MovieDetails /> && !User.role)
    return <Navigate to={redirectPath} replace />;

  if (!isLoggedIn) return <Navigate to={redirectPath} replace />;
  return children;
};

export default ProtectedRouter;
