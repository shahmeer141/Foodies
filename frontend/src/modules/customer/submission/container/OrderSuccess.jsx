"use client";
import InsetButton from "@/components/Button/InsetButton";
import React from "react";
import { Col, Row } from "react-bootstrap";
import { CheckCircle, ArrowLeft } from "react-bootstrap-icons";
import Link from "next/link";
import "../styles/style.css";
import { useSearchParams } from "next/navigation";

function OrderSuccess() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("on");

  return (
    <>
      <Row className="mx-0 d-flex flex-column my-sm-5 py-sm-4 my-1 py-1">
        <Col className="text-center ">
          <CheckCircle className="circle-icon text-success" size={60} />
        </Col>
        <Col lg={6} md={10} xs={12} className="mx-auto mt-5">
          <Row className="mx-0 d-flex flex-column">
            <Col className="thanks-title text-center font-museo-bold">
              <p>Thank you for your payment!</p>
            </Col>
            <Col className="text-center font-montserrat">
              <p>Your order has been placed successfully. 🎉 (Order # : {orderNumber})</p>
            </Col>
            <Col className="mt-0 text-center mb-5">
              <Link href="/" passHref>
                <InsetButton className="font-montserrat p-3 w-25 mt-2">
                  <ArrowLeft /> Back to Home
                </InsetButton>
              </Link>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
}

export default OrderSuccess;
