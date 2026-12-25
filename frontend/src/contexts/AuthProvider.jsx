// import { createContext, useContext, useEffect, useState } from "react";
// import instance from "../axios";
// import { useNavigate } from "react-router-dom";
// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [isAuth, setIsAuth] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     checkAuth();
//   }, []);
//   const checkAuth = async () => {
//     try {
//       await instance.get("/auth/me");
//       setIsAuth(true);
//     } catch (error) {
//       setIsAuth(false);
//     }
//   };
//   async function handleLogOut() {
//     try {
//       await instance.post("/auth/logout");
//       setIsAuth(false);
//       navigate("/");
//     } catch (error) {
//       console.log("Logout failed:", error);
//     }
//   }
//   return (
//     <AuthContext.Provider
//       value={{ isAuth, setIsAuth, checkAuth, handleLogOut }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export const useAuth = () => useContext(AuthContext);

import { createContext, useContext, useEffect, useState } from "react";
import instance from "../axios";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  async function checkAuth() {
    try {
      const response = await instance.get("/auth/me");

      setIsAuth(true);
      setUser(response.data.user);
      return response.data.user;
    } catch (error) {
      setIsAuth(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  async function handleLogOut() {
    try {
      await instance.post("/auth/logout");

      setIsAuth(false);
      setUser(null);
      navigate("/");
    } catch (error) {
      console.log("Logout failed:", error);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        isAuth,
        setIsAuth,
        user,
        setUser,
        loading,
        checkAuth,
        handleLogOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
