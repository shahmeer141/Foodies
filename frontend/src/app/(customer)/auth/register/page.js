"use client";
import CustomerRegister from "@/modules/customer/auth/registration/container/Register";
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
      <CustomerRegister />
    </>
  );
}

export default Page;
