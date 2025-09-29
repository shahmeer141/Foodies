"use client";
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);
  const [authFlag, setAuthFlag] = useState(false);
  const [local, setLocal] = useState("en");
  React.useEffect(() => {
    let user = localStorage.getItem("user-session");
    if (user) {
      setIsAuthenticated(true);
      let parsedUser = JSON.parse(user);
      setUserType(parsedUser.user?.role);
    }
  }, [authFlag]);
  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        setUserType,
        authFlag,
        userType,
        setAuthFlag,
        local,
        setLocal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
