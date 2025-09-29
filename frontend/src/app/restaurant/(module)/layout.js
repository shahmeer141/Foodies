/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import SideBarLayout from "@/modules/restaurant/layout/sidebar/container/SideBarLayout";

export default function RootLayout({ children }) {
  const router = useRouter();
  const { isAuthenticated, userType } = useAuth();
  const [valid, setValid] = React.useState(false);
  useEffect(() => {
    if (isAuthenticated && userType == "Restaurant") {
      setValid(true);
    } else router.push("/");
  }, []);
  return valid && <SideBarLayout>{children}</SideBarLayout>;
}
