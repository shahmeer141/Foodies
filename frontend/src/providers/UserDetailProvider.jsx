
import React, { useEffect, useState } from "react";
import UserContext from "@/contexts/UserContext";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import { AuthAPI } from "@/axiosConfig";
export default function UserDetailProvider({ children }) {
  const [userData, setUserData] = useState(null);
  const [userFlag, setUserFlag] = useState(null);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      AuthAPI.handlegetProfileDetailsApi().then((res) => {
       if(res?.code == 200 && res?.data?.userObject){
        setUserData(res?.data?.userObject)
       }
      });
    }
  }, [userFlag, isAuthenticated]);

  return (
    <UserContext.Provider value={{ userData, userFlag, setUserFlag }}>
      {children}
    </UserContext.Provider>
  );
}
