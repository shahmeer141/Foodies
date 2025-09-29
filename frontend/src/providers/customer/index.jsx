import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "@/hooks/AuthContext/AuthContext";
import UserDetailProvider from "../UserDetailProvider";
import CartProvider from "../CartProvider";
import { Toaster } from "react-hot-toast";
const queryClient = new QueryClient();

export default function Index({ children }) {
  return (
    <>
     
        <AuthProvider>
          <UserDetailProvider>
            <Toaster position="bottom-center" reverseOrder={false} />{" "}
            <CartProvider>
              <QueryClientProvider client={queryClient}>
                {children}
              </QueryClientProvider>
            </CartProvider>
          </UserDetailProvider>
        </AuthProvider>
      
    </>
  );
}
