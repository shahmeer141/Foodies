import CartContext from "@/contexts/CartContext";
import { getCart } from "@/hooks/useCartHook";
import React from "react";

const OrderTypes = {
  TAKE_AWAY: "TAKE_AWAY",
  DINNING: "DINE_IN",
};

export default function CartProvider({ children }) {
  const [payload, setPayload] = React.useState();
  const [cart, setCart] = React.useState(
    getCart({ orderType: OrderTypes["TAKE_AWAY"] })
  );

  return (
    <>
      <CartContext.Provider value={{ cart, setCart, payload, setPayload }}>
        {children}
      </CartContext.Provider>
    </>
  );
}
