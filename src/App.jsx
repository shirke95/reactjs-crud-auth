import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import AddTutorial from "./components/AddTutorial";
import Tutorial from "./components/Tutorial";
import TutorialsList from "./components/TutorialsList";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./components/Profile";

import { AuthContext } from "./context/AuthContext";

function App() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark">
        <div className="container">
          <Link to="/tutorials" className="navbar-brand">
            bezKoder
          </Link>

          {user && (
            <div className="navbar-nav me-auto">
              <Link to="/tutorials" className="nav-link">
                Tutorials
              </Link>

              <Link to="/add" className="nav-link">
                Add
              </Link>
            </div>
          )}

          <div className="navbar-nav ms-auto">
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-dark dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {user.sub}
                </button>

                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <span className="dropdown-item-text fw-bold">
                      {user.sub}
                    </span>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <Link className="dropdown-item" to="/profile">
                      Profile
                    </Link>
                  </li>

                  <li>
                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link to="/login" className="btn btn-outline-light btn-sm">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="container mt-3">
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <TutorialsList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tutorials"
            element={
              <ProtectedRoute>
                <TutorialsList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add"
            element={
              <ProtectedRoute>
                <AddTutorial />
              </ProtectedRoute>
            }
          />

          <Route
            path="/tutorials/:id"
            element={
              <ProtectedRoute>
                <Tutorial />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;
