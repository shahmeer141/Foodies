"use client";
import React, { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import CheckOutDetail from "./CheckOutDetail";
import { PersonCircle } from "react-bootstrap-icons";
import LoginModal from "./LoginModal";
import "../styles/style.css";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import PaymentMethod from "./PaymentMethod";
import ThemeButton from "@/components/Button/ThemeButton";
import { useRouter } from "next/navigation";

function DetailCard({data=null}) {
  const { isAuthenticated, userType } = useAuth();
  const router = useRouter();

  const [intentLoaded,setIntentLoaded] = useState(false);

  return (
    <Container>
      <Row>
        {!isAuthenticated ? (
          <Col xl={8} lg={7} md={12} className="left-container mt-5">
            <PersonCircle className="person-icon d-none d-sm-block" />
            <Row>
              <Col lg={12}>
                <p className="acc-title ms-5 mt-2">Your Account</p>
              </Col>
              <Col lg={12}>
                <p className="acc-text">
                  Please log in or sign up to continue with checkout.
                </p>
              </Col>
            </Row>
            <Row>
              <Col
                md={4}
                sm={4}
                xs={11}
                className="p-0 mb-2 mx-2"
              >
                <LoginModal />
              </Col>
              <Col
                md={3}
                sm={3}
                xs={11}
                className="p-0 mb-2 mx-3 d-flex align-items-center"
              >
                <ThemeButton onClick={()=>router.push("/auth/register")} className="login-btn mt-3">
                  <span className="theme-btn fs-6">Signup</span>
                </ThemeButton>
              </Col>
            </Row>
          </Col>
        ) : (
          <>
            {userType === "Customer" && (
              <Col xl={8} lg={7} md={12}>
                <PaymentMethod data={data} setIntentLoaded={setIntentLoaded} />
              </Col>
            )}
          </>
        )}

        <Col
          xl={4}
          lg={5}
          md={12}
          sm={12}
          xs={12}
          className="d-flex justify-content-end move-card"
        >
          <CheckOutDetail data={data} intentLoaded={intentLoaded} />
        </Col>
      </Row>
    </Container>
  );
}

export default DetailCard;