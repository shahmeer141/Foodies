"use client";
import Login from "@/modules/customer/auth/login/container/Login";
import React from "react";

function Page() {
  React.useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);
  return (
    <>
      <Login />
    </>
  );
}

export default Page;
