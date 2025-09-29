"use client";
import React from "react";
import { Col, Row } from "react-bootstrap";
import { Dash, Plus } from "react-bootstrap-icons";
import "../styles/style.css";
import useCartHook from "@/hooks/useCartHook";

function CheckOutDetail({intentLoaded= false,data=null}) {


  const getTotalItems = (items) => {
  if (!items || items.length === 0) return 0;

  return items.reduce((total, item) => total + (item.quantity || 0), 0);
};
  return (
    <Row className="mx-0 cart-card mt-5 mb-5 pb-2">
      <Col xs={12} className="mt-2 ms-3 d-flex flex-column title-container">
        <span className="cart-title font-montserrat py-0 my-0">Your Cart</span>
        <span className="cart-subtitle font-montserrat">
          {getTotalItems(data?.order_products)} item(s)
        </span>
      </Col>

      <Col xs={12} className="d-flex flex-column ms-2 justify-content-between">
        {data?.order_products?.map((prod, i) => (
          <Row className="mx-0 w-100 align-items-center mt-2" key={i}>
            <Col xs={4}>
              <span className="item-name font-montserrat">{prod?.menu_name} ({prod?.size_name})</span>
            </Col>
            <Col
              xs={4}
              className="btn-control-container d-flex justify-content-center mx-auto align-items-center font-montserrat px-0"
            >
              <span className="text-primary">{prod.quantity}</span>
            </Col>
            <Col
              xs={4}
              className="d-flex flex-column justify-content-center align-items-end"
            >
              <span className="cart-item-price font-montserrat">
                {prod.total_price}
              </span>
              <span className="font-montserrat text-muted text-tiny">
                ({prod?.quantity} X {prod.unit_price})
              </span>
            </Col>
            <span className="item-name font-montserrat">
              <div className="d-flex flex-column">
                {prod?.ingredients?.length > 0 &&
                prod?.ingredients?.some((ing) => ing.quantity > 0) &&
                prod?.ingredients.map(
                  (ing, idx) =>
                    ing.quantity > 0 && (
                      <span
                        key={idx}
                        className="text-tiny text-black-50 fw-bold"
                      >
                        Extra {ing.quantity} X {ing.name}
                      </span>
                    )
                )}
              </div>
            </span>
          </Row>
        ))}
      </Col>

      <Row className="mx-0 main-detail ms-2">
        <Row className="mx-0 mt-2 w-100 px-0">
          <Col xs={12} className="d-flex justify-content-between px-0 mx-0">
            <span className="amount-label ps-3">Total Amount</span>
            <span className="total-amount">{data?.amount}</span>
          </Col>
        </Row>

        <hr className="w-100 py-0 my-2" />

        <Col xs={12} className="d-flex justify-content-between mx-0 px-0">
          <p className="total-label py-0 my-0 ps-3">Total Payable</p>
          <p className="total-amount py-0 my-0">{parseInt(data?.amount)}</p>
        </Col>
      </Row>
    </Row>
  );
}

export default CheckOutDetail;
