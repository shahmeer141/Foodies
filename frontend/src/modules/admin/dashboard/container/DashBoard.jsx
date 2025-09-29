"use client";
import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import "../styles/style.css";
import DashBoardCard from "../Components/DashBoardCard";


function DashBoard() {
  
  const [data, setData] = useState([]);
  return (
    <>
      <Row className="mx-3">
        <Col xs={12}>
          <p className="dashboard-heading">Dashborad</p>
        </Col>
        <Col xs={12}>
          <DashBoardCard allData={data} />
        </Col>
      </Row>
    </>
  );
}

export default DashBoard;
