"use client";
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import Image from "next/image";
import { EmptyCartImage } from "@/assets/images";
import InsetButton from "@/components/Button/InsetButton";
import Link from "next/link";
import "../styles/style.css";
import DetailCard from "../components/DetailCard";

function CartCheckout() {
  const [data,setData] = useState(null)

  useEffect(()=>{
    const p_o = localStorage.getItem("p_O");
    if(p_o){
     setData(JSON.parse(p_o))
    }
  },[])

  return (
    <>
      {data && data?.status == "APPROVED" ? (
        <DetailCard data={data} />
      ) : (
        <div className="empty-cart-container d-flex justify-content-center align-items-center">
          <Row className="mx-0 d-flex flex-column justify-content-center align-items-center">
            <Col className="d-flex justify-content-center">
              <Image src={EmptyCartImage} alt="empty-logo" />
            </Col>
            <Col className="d-flex justify-content-center mt-2">
              <p className="empty-cart-heading font-montserrat">
                Please select a valid order for payment!
              </p>
            </Col>
            <Col md={6} xs={10} className="d-flex justify-content-center">
              <Link href="/">
                <InsetButton className="py-2">Go to Home</InsetButton>
              </Link>
            </Col>
          </Row>
        </div>
      )}
    </>
  );
}

export default CartCheckout;
