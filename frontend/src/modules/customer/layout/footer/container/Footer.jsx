import React from "react";
import "../styles/style.css";
import { Col, Row } from "react-bootstrap";
import Image from "next/image";
import { FoodiesLogo } from "@/assets/images";
import Link from "next/link";
import {
  Facebook,
  Twitter,
  Google,
  Youtube,
  Instagram,
} from "react-bootstrap-icons";

function Footer() {

  return (
    <div className="footer-container">
      <Row className=" d-flex justify-content-evenly mx-0 w-100 h-100 pt-5 pb-5">
        <Col
          md={4}
          xs={12}
          className="d-flex flex-column align-items-center mt-4"
        >
          <div className="logo-container">
            <Image src={FoodiesLogo} alt="FoodiesLogo" className="logo" />
          </div>
          <p className="footer-text mt-4">
            Welcome to Foodies
          </p>
        </Col>
        <Col
          md={3}
          sm={6}
          xs={12}
          className="d-flex flex-column align-items-center align-items-md-start mt-5"
        >
          <p className="h3 text-white pb-3 font-museo-normal">
            Restaurant
          </p>
          
            <Link className="contact-link" href="/restaurant/auth/register">
              <p className="footer-text font-montserrat">Restaurant Registration</p>
            </Link>
         
        </Col>
        <Col
          md={3}
          xs={12}
          className="d-flex flex-column align-items-md-start align-items-center mt-5 pb-md-0 pb-5"
        >
          <p className="h3 text-white font-museo-normal">
           Get In Touch
          </p>
          <Row className="mx-0 mt-4">
            <Col md={12}>
              <Facebook className="text-primary me-3 social-icon" />
              <Twitter className="text-primary me-3 social-icon" />
              <Google className="text-primary me-3 social-icon" />
              <Youtube className="text-primary me-3 social-icon" />
              <Instagram className="text-primary social-icon" />
            </Col>
          </Row>
        </Col>
      </Row>
      <Row className="mx-0 bg-white mt-2 p-4">
        <Col className="d-flex justify-content-center align-items-center">
          <span className="footer-date font-montserrat">2025 Foodies</span>
        </Col>
      </Row>
    </div>
  );
}

export default Footer;
