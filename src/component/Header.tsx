import React, { useState } from "react";
import { IoIosHeart } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { AppDispatch, RootState } from "../redux/Store";
import { setFilteredMovie } from "../redux/slices/MoviesSlice";
import { Button, IconButton, Menu, MenuItem } from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { logOut } from "../redux/slices/UserSlice";

interface IMenu {
  item: string;
  path: string;
}

interface HeaderProps {
  brandName?: string;
  menuItems?: IMenu[];
  navLinks?: Array<{ label: string; href: string; icon?: string }>;
}

const Header: React.FC<HeaderProps> = ({
  brandName = "Movies 🚀",
  menuItems = [
    { item: "Home", path: "/" },
    { item: "About", path: "/about" },
    { item: "Movies", path: "/movies" },
  ],
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeItem, setActiveItem] = useState<string>("Home");

  const toggleMenu = (): void => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (item: string): void => {
    setActiveItem(item);
    setIsOpen(false);
  };

  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setFilteredMovie(e.target.value));
  };

  const { Movies } = useSelector((state: RootState) => state.favorite);
  const { User, isLoggedIn } = useSelector((state: RootState) => state.user);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logOut());
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg">
      <div className="container">
        {/* Brand */}
        <Link
          className="navbar-brand fw-bold fs-3 text-gradient"
          to="/"
          style={{
            background: "linear-gradient(45deg, #f5d7d7ff, #4ecdc4, #45b7d1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {brandName}
        </Link>

        {/* Animated Burger Menu */}
        <button
          className={`navbar-toggler border-0 ${isOpen ? "collapsed" : ""}`}
          type="button"
          onClick={toggleMenu}
          style={{
            transform: isOpen ? "rotate(90deg)" : "none",
            transition: "transform 0.3s ease",
          }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div
          className={`collapse navbar-collapse d-flex flex-column flex-md-row justify-content-between ${
            isOpen ? "show" : ""
          }`}
        >
          {/* Main Menu Items */}
          <ul className="navbar-nav">
            {menuItems.map((item, index) => (
              <li key={index} className="nav-item mx-2">
                {/* <a href="/about"></a> */}
                <Link
                  className={`nav-link fw-semibold px-3 py-2 rounded-pill position-relative overflow-hidden ${
                    activeItem === item.item
                      ? // ? `btn btn-${getRandomColor()} btn-sm`
                        `btn btn-primary btn-sm`
                      : "text-light"
                  }`}
                  to={item.path}
                  onClick={() => {
                    handleItemClick(item.item);
                  }}
                  style={{
                    transition: "all 0.3s ease",
                    textDecoration: "none",
                    transform:
                      activeItem === item.item ? "scale(1.05)" : "scale(1)",
                  }}
                  onMouseEnter={(e) => {
                    if (activeItem !== item.item) {
                      e.currentTarget.style.transform = "scale(1.1)";
                      e.currentTarget.style.color = "#4ecdc4";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeItem !== item.item) {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.color = "";
                    }
                  }}
                >
                  {item.item}
                  {activeItem === item.item && (
                    <span
                      className="position-absolute top-0 start-0 w-100 h-100 rounded-pill"
                      style={{
                        animation: "pulse 2s infinite",
                        background: "rgba(255, 255, 255, 0.1)",
                        zIndex: -1,
                      }}
                    ></span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="navbar-nav ">
            <div className="nav-item me-4">
              <div className="d-flex align-items-center position-relative justify-content-between gap-3 position-static">
                <div className="input-group" style={{ minWidth: "300px" }}>
                  <span
                    className="input-group-text bg-transparent border-end-0"
                    style={{
                      border: "2px solid #4ecdc4",
                      borderRight: "none",
                    }}
                  >
                    🔍
                  </span>
                  <input
                    type="search"
                    className="form-control bg-transparent text-light border-start-0"
                    placeholder="Search something awesome..."
                    style={{
                      border: "2px solid #4ecdc4",
                      borderLeft: "none",
                      boxShadow: "none",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.boxShadow =
                        "0 0 15px rgba(78, 205, 196, 0.3)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = "none";
                    }}
                    onChange={handleChange}
                  />
                </div>
                {!isLoggedIn && (
                  <Button
                    component={Link}
                    to="/register"
                    variant="contained"
                    color="primary"
                    sx={{ ml: 2, whiteSpace: "nowrap", textTransform: "none" }}
                  >
                    Sign up
                  </Button>
                )}
                {/* {isLoggedIn && (
                  <>
                    <span className="text-light text-capitalize fs-5">
                      {User.name}
                    </span>
                    <Button
                      component={Link}
                      to=""
                      variant="contained"
                      color="error"
                      sx={{
                        ml: 2,
                        whiteSpace: "nowrap",
                        textTransform: "none",
                      }}
                    >
                      Log Out
                    </Button>
                  </>
                )} */}
                {isLoggedIn && (
                  <div>
                    <IconButton
                      size="large"
                      aria-label="account of current user"
                      aria-controls="menu-appbar"
                      aria-haspopup="true"
                      onClick={handleMenu}
                      sx={{ color: "white" }}
                    >
                      <AccountCircle sx={{ fontSize: 40 }} />
                    </IconButton>
                    <Menu
                      id="menu-appbar"
                      anchorEl={anchorEl}
                      anchorOrigin={{
                        vertical: "top",
                        horizontal: "right",
                      }}
                      keepMounted
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "right",
                      }}
                      open={Boolean(anchorEl)}
                      onClose={handleClose}
                    >
                      <MenuItem onClick={handleClose}>
                        {" "}
                        <Link to={"/profile"} className="text-decoration-none">
                          Profile
                        </Link>
                      </MenuItem>
                      <MenuItem onClick={handleClose}>
                        {" "}
                        <Link
                          to={"/register"}
                          className="text-decoration-none"
                          onClick={handleLogout}
                        >
                          Log Out
                        </Link>
                      </MenuItem>
                    </Menu>
                  </div>
                )}
                {User.role === "user" && (
                  <Link to={"movies/fav"}>
                    <div className="position-relative">
                      <button className="btn text-white fs-2">
                        <IoIosHeart />
                      </button>
                      <div
                        className="position-absolute text-white bg-danger rounded-pill d-flex justify-content-center align-items-center"
                        style={{ width: 20, height: 20, top: 10, right: 5 }}
                      >
                        {Movies.length}
                      </div>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 0.8; }
          50% { opacity: 0.4; }
          100% { opacity: 0.8; }
        }
        
        .navbar-brand:hover {
          transform: scale(1.05) !important;
          transition: transform 0.3s ease !important;
        }
        
        .nav-link {
          position: relative;
        }
        
        .nav-link:before {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 50%;
          background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }
        
        .nav-link:hover:before {
          width: 100%;
        }
      `}</style>
    </nav>
  );
};

export default Header;
