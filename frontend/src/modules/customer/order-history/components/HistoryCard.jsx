"use client";
import {
  Avatar,
  NoImage,
  PhoneIconSimple,
  EmailIcon,
  CalenderIcon,
  LocationIcon,
} from "@/assets/images";
import Image from "next/image";
import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import Accordion from "react-bootstrap/Accordion";
import { useAccordionButton } from "react-bootstrap/AccordionButton";
import { normalDateConvertor } from "@/helpers";
import { PaymentAPI } from "@/axiosConfig";
import InsetButton from "@/components/Button/InsetButton";
import { useRouter } from "next/navigation";

function ViewDetails({ children, eventKey }) {
  const decoratedOnClick = useAccordionButton(eventKey, () => {});
  return (
    <span
      className="view-detail-btn font-montserrat"
      onClick={decoratedOnClick}
    >
      {children}
    </span>
  );
}

function HistoryCard({ data, key, refetch }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const updateStatus = async (id, status) => {
    setIsUpdating(true);
    const obj = {
      order_id: id,
      status: status,
    };
    await PaymentAPI.updateOrderStatus(obj);
    refetch();
    setIsUpdating(false);
  };
  const router = useRouter()

  const handlePayNow=()=>{
    localStorage.setItem("p_O",JSON.stringify(data))
    router.push("/checkout")
  }

  return (
    <Accordion key={key}>
      <div className="history-card mt-4">
        <Row className="mx-0 card-container mx-auto">
          <Col
            md={2}
            xs={4}
            className="d-flex justify-content-center align-items-center"
          >
            <Image
              width={300}
              height={300}
              src={
                data?.restaurant_id?.avatar
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${data?.restaurant_id?.avatar}`
                  : Avatar
              }
              alt="avatar"
              className="card-avatar"
            />
          </Col>
          <Col
            md={4}
            xs={8}
            className="d-flex flex-column justify-content-center align-items-start"
          >
            <span className="card-name font-montserrat">
              {data?.restaurant_id?.name}
            </span>
            {data?.order_products?.map((order, i) => (
              <span className="card-unit font-montserrat" key={i}>
                {order?.menu_name} x {order?.quantity}
              </span>
            ))}
            <ViewDetails eventKey="0">View Details</ViewDetails>
          </Col>
          <Col
            md={3}
            xs={4}
            className="d-flex flex-column justify-content-center align-items-md-start align-items-center"
          >
            <span className="order-id-title font-montserrat mb-1">
              Order ID
            </span>
            <span className="order-id font-montserrat">
              {data?.order_number}
            </span>
          </Col>
          <Col
            md={3}
            xs={8}
            className="d-flex flex-column justify-content-center align-items-center"
          >
            {data?.status == "APPROVED" && <InsetButton className="w-content my-2 bg-success border-0" onClick={handlePayNow} >Pay Now</InsetButton>}

            {isUpdating ? (
              <span className="updating-status font-montserrat mb-2">
                Updating...
              </span>
            ) : (
              <select
                className={`chip-select-box text-capitalize ${
                  data?.status == "COMPLETED"
                    ? "bg-delivered"
                    : data?.status == "PENDING"
                      ? "bg-pending"
                      : data?.status == "REJECTED"
                        ? "bg-cancelled"
                        : data?.status == "APPROVED"
                          ? "bg-approved"
                          : data?.status == "CONFIRMED"
                            ? "bg-confirmed"
                            : data?.status == "CANCELLED"
                              ? "bg-cancelled"
                              : null
                }`}
                onChange={(e) => {
                  updateStatus(data._id, e.target.value);
                }}
              >
                <option value={data?.status}>{data?.status}</option>
                {data?.status == "PENDING" && (
                  <option value="CANCELLED">CANCELLED</option>
                )}
              </select>
            )}
            <span className="payment-title font-montserrat my-1">
              Total Payment
            </span>
            <span className="payment font-montserrat">{data?.amount}</span>
          </Col>
        </Row>

        <Accordion.Collapse eventKey="0">
          <div className="detail-container">
            <Row className="mx-0 d-flex flex-column detail-sub-card pb-4 w-100">
              <Col className="mt-0 py-2 detail-bar align-items-center">
                <Row className="mx-0 d-flex flex-row sub-card-content-container w-100">
                  <Col xs={12} className="">
                    <Row>
                      {data?.order_products?.map((item, index) => (
                        <Col md={6} xs={12} key={index} className="mt-2">
                          <Row className="mx-0 d-flex flex-row" key={index}>
                            <Col
                              md={2}
                              xs={4}
                              className="d-flex justify-content-center align-items-center"
                            >
                              {item?.menu_id?.image ? (
                                <Image
                                  width={300}
                                  height={300}
                                  src={`${process.env.NEXT_PUBLIC_FILES_BASE_URL}${item?.menu_id?.image}`}
                                  className="item-food-pic"
                                  alt="foodimage"
                                />
                              ) : (
                                <Image
                                  src={NoImage}
                                  className="item-food-pic"
                                  alt="foodimage"
                                />
                              )}
                            </Col>
                            <Col xs={8} className="d-flex flex-column">
                              <p className="detail-subcard-price font-montserrat my-0 mt-2">
                                {item?.menu_name}{" "}
                                <span>({item?.size_name})</span>
                              </p>
                              <p className="detail-subcard-price font-montserrat my-0 mt-0">
                                Item Code:
                                <span>&nbsp; {item?.menu_id?.item_code}</span>
                              </p>
                              <p className="detail-subcard-price font-montserrat my-0">
                                <span>
                                  {item?.quantity} X {item?.unit_price} ={" "}
                                  <span className="ps-2">
                                    {item?.total_price}
                                  </span>
                                </span>
                              </p>
                              {item?.ingredients?.length > 0 &&
                                item?.ingredients?.some(
                                  (ing) => ing.quantity > 0
                                ) &&
                                item?.ingredients.map(
                                  (ing, idx) =>
                                    ing.quantity > 0 && (
                                      <span
                                        className="text-tiny text-black-50 fw-bold"
                                        key={idx}
                                      >
                                        Extra {ing.quantity} X {ing.name}
                                      </span>
                                    )
                                )}
                            </Col>
                          </Row>
                        </Col>
                      ))}
                    </Row>
                  </Col>
                </Row>
              </Col>

              <Row className="mt-4 px-md-4 px-0">
                <Col
                  lg={4}
                  sm={6}
                  xs={12}
                  className="d-flex flex-flow-row justify-content-center mb-4"
                >
                  <Row className="mx-0 d-flex flex-sm-row flex-column">
                    <Col className="d-flex flex-column">
                      <span className="sub-detail-title font-montserrat">
                        Restaurant Information
                      </span>
                      <Row className="mx-0 m-0 p-0 mt-2">
                        <Col
                          xs={1}
                          className="d-flex justify-content-center align-items-center"
                        >
                          <Image
                            src={PhoneIconSimple}
                            className="sub-detail-icon"
                            alt="phone"
                          />
                        </Col>
                        <Col>
                          <span className="sub-detail-content font-montserrat">
                            {data?.restaurant_id?.contact_number}
                          </span>
                        </Col>
                      </Row>
                      <Row className="mx-0 m-0 p-0 mt-1">
                        <Col
                          xs={1}
                          className="d-flex justify-content-center align-items-center"
                        >
                          <Image
                            src={EmailIcon}
                            className="sub-detail-icon-mail"
                            alt="email"
                          />
                        </Col>
                        <Col>
                          <span className="sub-detail-content font-montserrat">
                            {data?.restaurant_id?.email}
                          </span>
                        </Col>
                      </Row>
                      <Row className="mx-0 m-0 p-0 mt-1">
                        <Col
                          xs={1}
                          className="d-flex justify-content-center align-items-center"
                        >
                          <Image
                            src={LocationIcon}
                            className="sub-detail-icon-mail"
                            alt="email"
                          />
                        </Col>
                        <Col>
                          <span className="sub-detail-content font-montserrat">
                            {data?.restaurant_id?.address}
                          </span>
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                </Col>

                <Col
                  lg={4}
                  sm={6}
                  xs={12}
                  className="d-flex flex-flow-row justify-content-center mb-4"
                >
                  <Row className="mx-0 d-flex flex-sm-row flex-column">
                    <Col className="d-flex flex-column">
                      <span className="sub-detail-title font-montserrat">
                        Creation Date & Time
                      </span>
                      <Row className="mx-0 d-flex flex-sm-row flex-column mt-2">
                        <Col
                          xs={1}
                          className="d-flex justify-content-center align-items-center"
                        >
                          <Image
                            src={CalenderIcon}
                            className="sub-detail-icon-calender"
                            alt="calendar"
                          />
                        </Col>
                        <Col xs={8} className="d-flex align-items-center">
                          <span
                            className="sub-detail-content font-montserrat"
                            style={{ minWidth: "max-content" }}
                          >
                            {normalDateConvertor(data?.created_at)}
                          </span>
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                </Col>
                <Col
                  lg={4}
                  sm={6}
                  xs={12}
                  className="d-flex flex-flow-row justify-content-center mb-4"
                >
                  <Row className="mx-0 price-receipt-box d-flex flex-column mt-2">
                    <Col className="d-flex flex-row justify-content-between">
                      <span>Total Amount</span>
                      <span>{data?.amount}</span>
                    </Col>
                    <hr className="mb-1" />
                    <Col className="d-flex flex-row justify-content-between">
                      <span>Total Paid</span>
                      <span>{data?.amount}</span>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Row>
          </div>
        </Accordion.Collapse>
      </div>
    </Accordion>
  );
}

export default HistoryCard;
