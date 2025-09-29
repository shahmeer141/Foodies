"use client";
import React from "react";
import Image from "next/image";
import {
  SmallHeightWave,
  HalfpizaSlice,
  HalfPizzaRight,
} from "@/assets/images/index";
import { Col, Row } from "react-bootstrap";
import "../styles/style.css";

function AuthCard(props) {
  return (
    <Row className="mx-0 bg-secondary d-flex justify-content-center auth-container mx-0">
      <Col xxl={5} xl={6} lg={6} md={8} xs={12} className="auth-form">
        {props.children}
      </Col>

      <Image
        src={HalfPizzaRight}
        alt="rightsignup "
        className="right-image d-none d-sm-block"
      />

      <Row>
        <Col>
          <Image
            src={SmallHeightWave}
            alt="wave-image"
            className="wave-image "
          />
          <Image
            src={HalfpizaSlice}
            alt="Half-pizza"
            className="Half-pizza d-md-none d-lg-block d-sm-none d-md-block d-none d-sm-block"
          />
        </Col>
      </Row>
    </Row>
  );
}

export default AuthCard;
