import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/hooks/AuthContext/AuthContext";
import UserDetailProvider from "../UserDetailProvider";
import { Toaster } from "react-hot-toast";


const queryClient = new QueryClient();

export default function Index({ children }) {
  return (
    <>
      
        <AuthProvider>
          <UserDetailProvider>
            <Toaster position="bottom-center" reverseOrder={false} limite={1} />{" "}
            <QueryClientProvider client={queryClient}>
              {children}
            </QueryClientProvider>
          </UserDetailProvider>
        </AuthProvider>
     
    </>
  );
}
