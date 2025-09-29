import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import { NoImage } from "@/assets/images";
import { GeoAlt, StarFill } from "react-bootstrap-icons";


function BannerInfo({ data }) {
  return (
    <div className="detail-container">
      <Container>
        <Row>
          <Col
            lg={4}
            xs={12}
            className="d-flex justify-content-lg-start justify-content-center"
          >
            <Image
              src={
                data.avatar
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${data.avatar}`
                  : "/no-image.png"
              }
              alt="profile"
              className="detail-profile-image"
              width={200}
              height={200}
            />
          </Col>
          <Col
            lg={4}
            sm={6}
            xs={12}
            className="d-flex justify-content-md-start justify-content-center mt-lg-0 mt-3"
          >
            <Col xs={12}>
              <div className="mb-2  ">
                <span className="detail-name font-montserrat">
                  {data?.name || "Unnamed Restaurant"}
                </span>
              </div>
              <div className="mb-2">
                <span className="detail-location font-montserrat">
                  <GeoAlt className="me-2" />
                  {data?.address || "No address provided"}
                </span>
              </div>
            </Col>
          </Col>
          <Col
            lg={4}
            sm={6}
            xs={10}
            className="d-flex mt-lg-0 mt-3 justify-content-center"
          >

          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default BannerInfo;
