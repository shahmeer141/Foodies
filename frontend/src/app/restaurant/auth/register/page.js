"use client";
import Register from "@/modules/restaurant/auth/registration/container/Register";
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
      <Register />
    </>
  );
}

export default Page;
