"use client";
import React from "react";
import InsetButton from "@/components/Button/InsetButton";
import { Col, Row } from "react-bootstrap";
import Link from "next/link";
import "../styles/style.css";
function Header() {
  return (
    <>
      <Row className="justisfy-content-between all-margin">
        <Col lg={9} md={8} sm={6} xs={12}>
          <p className="profile-name font-montserrat">
            Restaurant Profile
          </p>
        </Col>
        <Col
          lg={3}
          md={4}
          sm={6}
          xs={12}
          className="d-flex justify-content-end p-2"
        >
          <Link href="my-profile/edit">
            <InsetButton className="profile-button rounded">
              Edit Profile
            </InsetButton>
          </Link>
        </Col>
      </Row>
    </>
  );
}

export default Header;
