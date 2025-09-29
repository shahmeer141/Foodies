import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import SideBar from "../components/SideBar";
import "../styles/style.css";
import Image from "next/image";
import { SmallHeightWave } from "@/assets/images";

function SideBarLayout({ children }) {
  return (
    <div className="bg-secondary position-relative">
      <Container className="d-flex main-container justify-content-center" fluid>
        <Row className="mx-0 restaurant-container mx-0">
          <Col xxl={3} md={4} xs={12} className="bg-white sidebar-container">
            <SideBar />
          </Col>
          <Col xxl={9} md={8} xs={12} className="right-container">
            {children}
          </Col>
        </Row>
      </Container>
      <Image src={SmallHeightWave} alt="wave" className="small-wave" />
    </div>
  );
}

export default SideBarLayout;
