import { createContext, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const getUser = () => {
    const token = localStorage.getItem("access_token");

    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch {
      localStorage.removeItem("access_token");
      return null;
    }
  };

  const [user, setUser] = useState(getUser);

  const login = (token) => {
    localStorage.setItem("access_token", token);
    setUser(jwtDecode(token));
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
