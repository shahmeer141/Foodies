"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/AuthContext/AuthContext";

export default function RootLayout({ children }) {
  const router = useRouter();
  const { isAuthenticated, userType } = useAuth();
  useEffect(() => {
    if (isAuthenticated) {
      if (userType == "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/");
      }
    }
  }, [isAuthenticated, router, userType]);
  return <>{!isAuthenticated && children}</>;
}
