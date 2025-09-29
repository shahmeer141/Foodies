import React, { useContext } from "react";
import {
  EmailIcon,
  LocationIcon,
  PhoneIconSimple,
  UrlIcon,
} from "@/assets/images";
import Image from "next/image";
import { Col, Row, Spinner } from "react-bootstrap";
import "../styles/style.css";
import UserContext from "@/contexts/UserContext";

function Information() {

  const { userData, loading } = useContext(UserContext)
  return (
    <>
      <Row className="bg-white mt-3 rounded all-margin">
        {loading ? (
          <Col
            xs={12}
            className="d-flex justify-content-center align-items-center my-5"
          >
            <Spinner size="lg" variant="primary" />
          </Col>
        ) : (
          <>
            <Col lg={6} md={12} sm={12} xs={12} className="mt-4 info-data">
              <Col>
                <p className="profile-sub-heading font-montserrat">
                  Restaurant Name
                </p>
              </Col>
              <Col>
                <p className="profile-sub-txt font-montserrat">
                  <Image
                    src={UrlIcon}
                    alt="url icon"
                    className="image-icon"
                  />
                  {userData?.name}
                </p>
              </Col>
              <Col>
                <p className="profile-sub-heading font-montserrat">
                  Location
                </p>
              </Col>
              <Col>
                <p className="profile-sub-txt font-montserrat">
                  <Image
                    src={LocationIcon}
                    alt="location icon"
                    className="image-icon"
                  />
                  {userData?.address}
                </p>
              </Col>

              <Col>
                <p className="profile-sub-heading font-montserrat">
                  Email Address
                </p>
              </Col>
              <Col>
                <p className="profile-sub-txt font-montserrat">
                  <Image
                    src={EmailIcon}
                    alt="email icon"
                    className="image-icon"
                  />
                  {userData?.email}
                </p>
              </Col>
            </Col>

            <Col lg={6} md={12} sm={12} xs={12} className="mt-4 info-data">
              <Col>
                <p className="profile-sub-heading font-montserrat">
                  Contact Number
                </p>
              </Col>
              <Col>
                <p className="profile-sub-txt font-montserrat">
                  <Image
                    src={PhoneIconSimple}
                    alt="phone icon"
                    className="image-icon"
                  />
                  {userData?.contact_number}
                </p>
              </Col>
              <Col>
                <p className="profile-sub-heading font-montserrat">
                  Stripe Public Key
                </p>
              </Col>
              <Col>
                <p className="profile-sub-txt font-montserrat">
                  🔑 {userData?.public_key || "Not available"}
                </p>
              </Col>

              <Col>
                <p className="profile-sub-heading font-montserrat">
                  Stripe Secret Key
                </p>
              </Col>
              <Col>
                <p className="profile-sub-txt font-montserrat">
                  🔒 {userData?.secret_key ? "Available" : "Not Available"}
                </p>
              </Col>
            </Col> 
          </>
        )}
      </Row>
    </>
  );
}

export default Information;
