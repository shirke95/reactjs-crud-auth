import { useNavigate } from "react-router-dom";
import AuthService from "../services/auth.service";

function LogoutButton() {
  const navigate = useNavigate();

  const logout = () => {
    AuthService.logout();
    navigate("/login");
  };

  return (
    <button className="btn btn-danger" onClick={logout}>
      Logout
    </button>
  );
}

export default LogoutButton;
