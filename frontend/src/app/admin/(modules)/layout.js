"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import AdminLayout from "@/modules/admin/layout/admin-layout/container/AdminLayout";
import "bootstrap/dist/css/bootstrap.min.css";
import "../style.css";

export default function RootLayout({ children }) {
  const router = useRouter();
  const { isAuthenticated, authFlag, userType } = useAuth();
  const [valid, setValid] = React.useState(false);
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin/auth/login");
    }
    if (isAuthenticated && userType != "admin") {
      router.push("/");
    }
    if (isAuthenticated && userType == "admin") {
      setValid(true);
       router.push("/admin/dashboard");
    }
  }, [isAuthenticated, authFlag, router]);
  return valid && <AdminLayout>{children}</AdminLayout>;
}
