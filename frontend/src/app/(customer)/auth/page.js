"use client";
import React from "react";
import Login from "@/modules/customer/auth/login/container/Login";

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
