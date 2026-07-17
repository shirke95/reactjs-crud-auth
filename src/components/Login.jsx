import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthService from "../services/auth.service";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();

  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await AuthService.login(form.username, form.password);

      login(response.access_token);

      navigate("/tutorials");
    } catch (error) {
      alert("Invalid username or password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <h3>Login</h3>

        <form onSubmit={handleLogin}>
          <input
            className="form-control mb-3"
            name="username"
            placeholder="Username"
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />

          <button className="btn btn-primary">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;
