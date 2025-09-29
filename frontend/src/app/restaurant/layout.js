"use client";
import Loading from "./loading";
import React, { Suspense } from "react";
import { AuthProvider } from "@/hooks/AuthContext/AuthContext";
import Header from "@/modules/restaurant/layout/header/container/Header";
import Footer from "@/modules/restaurant/layout/footer/container/Footer";
import Providers from "@/providers/restaurant";
import "bootstrap/dist/css/bootstrap.min.css";
import "../global.scss";
import "./style.css";
import UserDetailProvider from "@/providers/UserDetailProvider";

const RootLayout = ({ children }) => {
  return (
    <html lang={"en"}>
      <head>
        <title>Foodies : Restaurant</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      </head>
      <body>
        <main className="restaurant-main">
          <Providers>
            <Header />
            <Suspense fallback={<Loading />}>
              {children}
              <Footer />
            </Suspense>
          </Providers>
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
