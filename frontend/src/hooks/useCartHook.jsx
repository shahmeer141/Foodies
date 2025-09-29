import { useContext } from "react";
import {
  find,
  divide,
  subtract,
  multiply,
  sum,
  sumBy,
  isEqual,
  clone,
  remove,
  omit,
  upperCase,
} from "lodash";
import { Format, generateUID } from "@/helpers";
import CartContext from "@/contexts/CartContext";

const OrderTypes = {
  TAKE_AWAY: "TAKE_AWAY",
  DINNING: "DINE_IN",
};

const defaultCart = ({ orderType = "TAKE_AWAY" }) => {
  return {
    uuid: generateUID(),
    content: [],
    subTotal: 0,
    totalItems: 0,
    discount: 0,
    orderType: orderType,
    customer: null,
    total: 0,
    restaurant_id: null,
    paymentType: "CARD",
    allocatedInfoRestaurant: null,
  };
};

export function getCart({ orderType = "TAKE_AWAY" }) {
  let cart = JSON.parse(
    typeof localStorage !== "undefined" && localStorage.getItem("cart-v1-idx"),
  );
  if (cart) return cart;
  cart = defaultCart({ orderType });
  saveCart(cart);
  return cart;
}

export function getCarts() {
  let cartArray = JSON.parse(
    typeof localStorage !== "undefined" &&
    localStorage.getItem("cart-v1-array"),
  );
  if (cartArray) return cartArray;
  return [];
}

export function saveCart(cartData) {
  typeof localStorage !== "undefined" &&
    localStorage.setItem("cart-v1-idx", JSON.stringify(cartData));
}

function saveCarts(cartArray = []) {
  typeof localStorage !== "undefined" &&
    localStorage.setItem("cart-v1-array", JSON.stringify(cartArray));
}

export default function useCartHook() {
  let { setCart, payload, setPayload } = useContext(CartContext);
  let cart = getCart({ orderType: "TAKE_AWAY" });
  const addProduct = (product) => {
    product.rowIdx = generateUID();
    // const _product = find(cart?.content, (obj) => {
    //   return (
    //     obj.productId === product.productId && isEqual(product.size, obj.size)
    //   );
    // });

    // if (_product) {
    //   _product.qty += 1;
    //   updateProduct(_product);
    //   return;
    // }

    cart.content = [...cart.content, product];

    save(cart);
  };
  const save = (cart) => {
    cart = calculateCart(cart);
    saveCart(cart);
    setCart(() => clone(cart));
  };

  const decimal = (number, places = 2) => {
    return Format.toDecimal(number, places);
  };
  const calculateCart = (cart) => {
    // Calculate Total Items
    cart.totalItems = sumBy(cart.content, "qty");
    // Calculate Sub Total
    cart.subTotal = decimal(sumBy(cart.content, "totalPrice"));
    //Calculate Total Amount
    cart.total = decimal(
      subtract(sum([cart.subTotal, cart.shippingCost]), cart.discount),
    );

    return cart;
  };

  const removeProduct = (product) => {
    if (!product) return;
    if (typeof product === "object") {
      removeProduct(product.rowIdx);
    }
    cart.content = remove(cart.content, function (obj) {
      return obj.rowIdx !== product;
    });
    save(cart);
  };

  const updateProduct = (updatedProduct) => {
    const _product = find(cart.content, (obj) => {
      return (
        obj.productId === updatedProduct.productId &&
        isEqual(updatedProduct.size, obj.size)
      );
    });
    if (_product) {
      _product.qty = Number(updatedProduct.qty);
      _product.totalPrice = decimal(
        multiply(Number(updatedProduct.qty), Number(_product.unitPrice)),
      );

      const ingredientTotals = decimal(
        sumBy(_product.ingredients?.price, "totalPrice"),
      );
      _product.totalPrice = sum([_product.totalPrice, ingredientTotals]);

      save(cart);
      return;
    }
    addProduct(updatedProduct);
  };

  //  Adding Same PRoduct
  const addSameProduct = (updatedProduct,i) => {
    const _product = cart.content[i]
    if (_product) {
      _product.qty = Number(_product.qty + 1);
      _product.totalPrice = decimal(
        multiply(Number(_product.qty), Number(_product.unitPrice)),
      );

      const ingredientTotals = decimal(
        sumBy(_product.ingredients?.price, "totalPrice"),
      );
      _product.totalPrice = sum([_product.totalPrice, ingredientTotals]);

      save(cart);
      return;
    }
    addProduct(updatedProduct);
  };

  // Decrease Same Product

  const decreaseSameProduct = (updatedProduct,i) => {
    const _product = cart.content[i]
    if (_product) {
      _product.qty = Number(_product.qty - 1);
      _product.totalPrice = decimal(
        multiply(Number(_product.qty), Number(_product.unitPrice)),
      );

      const ingredientTotals = decimal(
        sumBy(_product.ingredients?.price, "totalPrice"),
      );
      _product.totalPrice = sum([_product.totalPrice, ingredientTotals]);

      save(cart);
      return;
    }
  };


  const clearCart = () => {
    save(defaultCart({ orderType: OrderTypes["TAKE_AWAY"] }));
  };

  return {
    totalItems: cart.totalItems,
    subTotal: cart.subTotal,
    items: cart.content,
    discount: cart.discount,
    total: cart.total,
    orderType: cart.orderType,
    paymentType: cart.paymentType,
    cart,
    payload,
    customer: cart.customer,
    cartArray: getCarts(),
    allocatedInfoRestaurant: cart.allocatedInfoRestaurant,
    addProduct,
    removeProduct,
    clearCart,
    setPayload,
    updateProduct,
    addSameProduct,
    decreaseSameProduct
  };
}
