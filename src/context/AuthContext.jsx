import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load from localStorage when app starts
  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole) setUser({ role: savedRole });
  }, []);

  const login = (role) => {
    localStorage.setItem("role", role);
    setUser({ role });
    navigate("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("role");
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
