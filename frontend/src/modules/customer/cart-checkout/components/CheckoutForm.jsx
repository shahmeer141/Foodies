import React, { useState } from "react";
import {
  useStripe,
  useElements,
  PaymentElement,
} from "@stripe/react-stripe-js";
import ThemeButton from "@/components/Button/ThemeButton";
import { getCart } from "@/hooks/useCartHook";
import { generateUID } from "@/helpers";
import { PaymentAPI } from "@/axiosConfig";

export default function CheckoutForm({data}) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // make order after payment success

  const handlePayApprovedOrder = async (intent) => {
    if (data) {
       const orderObj = {
        payment_intent: intent,
        order_id: data?._id
       }
      const response = await PaymentAPI.payApprovedOrder(orderObj);
      return response;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {},
      redirect: "if_required", 
    });

    if (error) {
      setMessage(error.message || "An unexpected error occurred.");
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      // Creating order after successful payment
      try {
        const resp = await handlePayApprovedOrder(paymentIntent.id);

        if (resp.code == 200) {
          localStorage.removeItem("cart-v1-idx");
          localStorage.removeItem("p_O");
          localStorage.removeItem("guestInfo");
          window.location.href = `/success?on=${resp?.data?.order?.order_number}`;
        } else {
          setMessage(data.message || "Failed to create order.");
        }
      } catch (err) {
        console.error("Error creating order:", err);
        setMessage("Something went wrong while saving order.");
      }
    } else {
      setMessage("Payment processing...");
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 400,
        margin: "0 auto",
        padding: "0.5rem",
        borderRadius: "10px",
        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      }}
    >
      <PaymentElement />
      <ThemeButton
        type="submit"
        disabled={!stripe || loading}
        style={{
          marginTop: "20px",
          width:"100%"
        }}
      >
        {loading ? "Processing..." : "Pay Now"}
      </ThemeButton>
      {message && (
        <div style={{ marginTop: "10px", color: "red" }}>{message}</div>
      )}
    </form>
  );
}
