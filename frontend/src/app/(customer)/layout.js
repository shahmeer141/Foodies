"use client";
import { Suspense } from "react";
import Loading from "./loading";
import Footer from "@/modules/customer/layout/footer/container/Footer";
import Providers from "@/providers/customer";
import Header from "@/modules/restaurant/layout/header/container/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import "../global.scss";
import "./style.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Foodies</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <main className="customer-main">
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
}
