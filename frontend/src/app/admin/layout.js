/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React, { Suspense } from "react";
// import "../global.scss";
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Loading from "../restaurant/loading";
import Providers from "@/providers/admin";


function Rootlayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Foodies : Admin</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;600;700&family=Noto+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <main className="admin-main">
          <Providers>
            <Suspense fallback={<Loading />}>{children}</Suspense>
          </Providers>
        </main>
      </body>
    </html>
  );
}

export default Rootlayout;
