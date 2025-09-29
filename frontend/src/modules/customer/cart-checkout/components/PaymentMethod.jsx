"use client";
import React, { useState } from "react";
import { Col, Row, Spinner } from "react-bootstrap";
import { CashCoin, CreditCard } from "react-bootstrap-icons";
import InsetButton from "@/components/Button/InsetButton";
import "../styles/style.css";
import useCartHook, { getCart } from "@/hooks/useCartHook";
import { PaymentAPI } from "@/axiosConfig";
// stripe control
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CheckoutForm from "./CheckoutForm";

function PaymentMethod({setIntentLoaded,data=null}) {
  // stripe control
  const [intentLoading, setIntentLoading] = useState(false);
  const [stripePromise, setStripePromise] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);

  const handleCreateIntent = async () => {
    setIntentLoading(true);
    try {
      const response = await PaymentAPI.createPaymentIntent({
        amount: data?.amount,
        restaurantId: data?.restaurant_id?._id,
        order_id: data?._id
      });
      if (response?.data?.clientSecret && response?.data?.publishableKey) {
        setStripePromise(loadStripe(response.data.publishableKey));
        setClientSecret(response.data.clientSecret);
        setIntentLoading(false);
        setIntentLoaded(true);
      }
    } catch (error) {
      console.error("Error creating payment intent:", error);
    } finally {
      setIntentLoading(false);
    }
  };

  return (
    <Row>
      {!stripePromise && !clientSecret && (
        <Col xl={12} lg={12} className="payment-container mt-4 mx-2">
          <CreditCard className="payment-icon d-none d-sm-block" />
          <Row>
            <Col lg={12}>
              <p className="acc-title py-0 my-0">Select Payment Method</p>
            </Col>
          </Row>
          <Row>
            <Col lg={4} md={4} className="payment-section">
              <Col className={`payment-title mb-3 active`} lg={12}>
                <p className="ms-3 pt-2">
                  <CashCoin className="me-1" />
                  Online Payment
                </p>
              </Col>
            </Col>
            <Col lg={8} md={8}>
              <Row className="mx-0 mt-2 w-100">
                <Col xs={12}>
                  <p className="on-payment-title mx-3 py-0 my-0">Online Payment</p>
                </Col>
                <Col xs={12}>
                  <p className="mx-3 text-muted w-`100">
                    Pay your order online using our secure payment gateway.
                  </p>
                </Col>
                <Col lg={12} className="my-3">
                  <InsetButton
                    onClick={handleCreateIntent}
                    disabled={intentLoading}
                  >
                    <p className="pay-btn d-flex align-items-center justify-content-center">
                      {intentLoading ? "Processing..." : "Pay Now"}
                      <span className="ms-2">{parseInt(data?.amount)}</span>
                      {intentLoading && (
                        <Spinner size="sm" variant="light" className="ms-2" />
                      )}
                    </p>
                  </InsetButton>
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>
      )}
      {!intentLoading && stripePromise && clientSecret && (
        <Col xl={12} lg={12} className="payment-container mt-4 mx-2">
          <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm data={data} />
          </Elements>
        </Col>
      )}
    </Row>
  );
}

export default PaymentMethod;
