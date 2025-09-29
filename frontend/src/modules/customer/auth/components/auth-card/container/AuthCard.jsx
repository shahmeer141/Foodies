"use client";
import React from "react";
import Image from "next/image";
import {
  RightSignup,
  WaveImageSmall,
  BurgerImage,
} from "@/assets/images/index";
import { Col, Row } from "react-bootstrap";
import "../styles/style.css";

function AuthCard(props) {
  return (
    <Row className="mx-0 bg-secondary d-flex justify-content-center auth-container">
      <Col xxl={5} xl={6} lg={6} md={8} xs={12} className="auth-form">
        {props.children}
      </Col>

      <Image src={RightSignup} alt="rightsignup " className="right-image" />

      <Row className="mx-0">
        <Col>
          <Image
            src={BurgerImage}
            alt="burger-logo"
            className="burger-image d-lg-block d-none"
          />
          <Image
            src={WaveImageSmall}
            alt="wave-image"
            className="wave-image "
          />
        </Col>
      </Row>
    </Row>
  );
}

export default AuthCard;
