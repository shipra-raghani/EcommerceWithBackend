import { createContext, useContext, useEffect, useState } from "react";
import instance from "../axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);
  const checkAuth = async () => {
    try {
      await instance.get("/auth/me");
      setIsAuth(true);
    } catch (error) {
      setIsAuth(false);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuth, setIsAuth, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
