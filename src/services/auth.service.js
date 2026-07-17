import api from "./api";

const login = async (username, password) => {
  const formData = new URLSearchParams();

  formData.append("username", username);
  formData.append("password", password);

  const response = await api.post("/users/login", formData, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  localStorage.setItem("access_token", response.data.access_token);

  return response.data;
};

const logout = () => {
  localStorage.removeItem("access_token");
};

const isLoggedIn = () => {
  return !!localStorage.getItem("access_token");
};

export default {
  login,
  logout,
  isLoggedIn,
};
