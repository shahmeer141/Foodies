"use client";
import React, { useContext } from "react";
import { Alert, Col, Container, Row } from "react-bootstrap";
import Header from "../components/Header";
import Information from "../components/Information";
import "../styles/style.css";
import UserContext from "@/contexts/UserContext";
import { useQuery } from "@tanstack/react-query";
import { AuthAPI } from "@/axiosConfig";

function Profile() {
  const { userData } = useContext(UserContext);
  const { data, isLoading } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["profile"],
    queryFn: () => AuthAPI.handlegetProfileDetailsApi(userData?.restaurant?.id),
    enabled: !!userData,
  });
  return (
    <>
      <Container className="main-profile-container">
        <Row className="d-flex flex-column mt-5">
          <Col>
            <Header />
          </Col>
          <Col>
            <Alert  variant="warning" className="text-center">
              To show your restaurant profile in customer search, please add the restaurant payment details.
            </Alert>
          </Col>
          <Col>
            <Information
              data={data}
              loading={isLoading}
              email={userData?.email}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Profile;
