import { DetailSideImage } from "@/assets/images";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Col, Container, Nav, Row, Spinner, Tab } from "react-bootstrap";
import ProductCard from "./ProductCard";
import { Dash, Plus } from "react-bootstrap-icons";
import InsetButton from "@/components/Button/InsetButton";
import Link from "next/link";
import useCartHook, { getCart, saveCart } from "@/hooks/useCartHook";
import { Format, generateUID } from "@/helpers";
import { useParams, useRouter } from "next/navigation";
import { FoodManagementAPI, PaymentAPI } from "@/axiosConfig";
import { GeneralAPI } from "@/axiosConfig";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import toast from "react-hot-toast";
import DetailCard from "../../cart-checkout/components/DetailCard";

function DetailLayout({ data }) {
  const [categoryList, setCategoryList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cards, setCards] = useState([]);
  const [isCardsLoading, setIsCardsLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const { restaurant_id } = useParams();
  const { userType } = useAuth();

  const getAllMenuCategories = async () => {
    try {
      const response = await FoodManagementAPI.handelGetAllMenuCategories();
      if (response && response.code === 200) {
        setCategoryList(response.data.items);
        setIsLoading(false);
        const AllData = response.data.items;
        if (AllData.length > 0) {
          handleCategoryClick(AllData[0]._id);
        } else {
          setIsCardsLoading(false);
          setCards([]);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllMenuCategories();
    if (restaurant_id) {
      let ls =
        typeof localStorage !== "undefined" &&
        localStorage.getItem("cart-v1-idx");
      if (ls) {
        let cart = JSON.parse(ls);
        cart.restaurant_id = restaurant_id;
        saveCart(cart);
      }
    }
  }, [restaurant_id]);

  const {
    items,
    totalItems,
    removeProduct,
    updateProduct,
    decreaseSameProduct,
    addSameProduct,
    subTotal,
  } = useCartHook() || {};

  const handleCategoryClick = async (categoryId) => {
    try {
      setIsCardsLoading(true);
      const res = await GeneralAPI.getAllMenuById(restaurant_id, categoryId);
      setCards(res?.data?.items || []);
    } catch (error) {
      console.error("Failed to fetch menus:", error);
      setCards([]);
    } finally {
      setIsCardsLoading(false);
    }
  };

  const decreaseProd = (cartItem, i) => {
    if (cartItem.qty > 1) {
      decreaseSameProduct(cartItem, i);
    } else {
      removeProduct(cartItem);
    }
  };

  const increaseProd = (cartItem, i) => {
    addSameProduct(cartItem, i);
  };

  const router = useRouter()

  const handleCreateOrder = async () => {
    setOrderLoading(true)
    let cart = getCart({ order_type: "TAKE_AWAY" });
    if (cart) {
      let cartObj = {
        amount: cart.total,
        restaurant_id: cart.restaurant_id,
        payment_intent_id: null,
        order_number: generateUID(),
        order_type: cart.order_type || "TAKE_AWAY",
        order_products: [],
      };
      for (let i = 0; i < cart.content.length; i++) {
        cartObj.order_products.push({
          size_name: cart.content[i].name,
          menu_name: cart.content[i].menuName,
          menu_id: cart.content[i].menuId,
          menu_size_id: cart.content[i].menuSizeId,
          total_price: cart.content[i].totalPrice,
          quantity: cart.content[i].qty,
          unit_price: cart.content[i].unitPrice,
          ingredients: cart.content[i].ingredients,
        });
      }

      const response = await PaymentAPI.createOrder(cartObj);

      if (response.code == 200) {
        localStorage.removeItem("cart-v1-idx");
        localStorage.removeItem("guestInfo");
        router.push("/customer/orders")
        setOrderLoading(false)
      } else {
        setMessage(data.message || "Failed to create order.");
        setOrderLoading(false)
      }

      return response;
    }
  };

  return (
    <Container fluid className="mx-0">
      {isLoading ? (
        <div className="w-100 my-5 d-flex justify-content-center align-items-center">
          <Spinner variant="primary" size="lg" />
        </div>
      ) : (
        <Tab.Container id="left-tabs-example" defaultActiveKey={0}>
          <Row>
            <Col lg={2} xs={3} className="sidetabs-container px-0 mx-0">
              <Nav className="flex-column mt-5">
                {categoryList?.map((tab, i) => (
                  <Nav.Item
                    key={i}
                    className="d-flex justify-content-end"
                    onClick={() => handleCategoryClick(tab._id)}
                  >
                    <Nav.Link
                      className="d-flex justify-content-end"
                      eventKey={i}
                    >
                      {tab.name}
                    </Nav.Link>
                  </Nav.Item>
                ))}
              </Nav>
            </Col>
            <Col lg={6} xs={9}>
              <Tab.Content className="mt-5">
                {categoryList?.map((tab, i) => (
                  <Tab.Pane key={i} eventKey={i}>
                    <Col xs={12} className="mb-3">
                      <span className="tab-content-title">{tab.title}</span>
                    </Col>
                    {isCardsLoading ? (
                      <Col
                        xs={12}
                        className="my-5 pt-5 d-flex justify-content-center"
                      >
                        <Spinner size="lg" variant="primary" />
                      </Col>
                    ) : cards.length > 0 ? (
                      <Col xs={12} className="d-flex flex-column">
                        {cards.map((card, i) => (
                          <React.Fragment key={i}>
                            <ProductCard card={card} data={data} />
                          </React.Fragment>
                        ))}
                      </Col>
                    ) : (
                      <span className="not-found">
                        <i>No Menus Found</i>
                      </span>
                    )}
                  </Tab.Pane>
                ))}
              </Tab.Content>
            </Col>
            <Col lg={3} className="d-lg-block pb-2 px-0 mx-0 d-none">
              {items && totalItems && totalItems > 0 ? (
                <Row className="mx-0 cart-card-container d-flex flex-column">
                  <Col
                    xs={12}
                    className="mt-2 ps-3 d-flex flex-column title-container"
                  >
                    <span className="cart-title font-montserrat">
                      Your Cart
                    </span>
                    <span className="cart-subtitle font-montserrat">
                      {totalItems} {totalItems > 1 ? "items" : "item"}
                    </span>
                  </Col>
                  {items.map((prod, i) => (
                    <Col
                      xs={12}
                      className="d-flex py-3 px-0 mx-0 border-bottom justify-content-between"
                      key={i}
                    >
                      <Row className="mx-0 w-100">
                        <Col xs={4}>
                          <span className="item-name font-montserrat">
                            {prod.menuName} ({prod.name})
                          </span>
                        </Col>
                        <Col
                          xs={4}
                          className="btn-control-container d-flex justify-content-between mx-auto align-items-center font-montserrat px-0"
                        >
                          <button
                            className="text-inifo remove me-1"
                            onClick={() => decreaseProd(prod, i)}
                          >
                            <Dash />
                          </button>
                          <span className="text-primary">{prod.qty}</span>
                          <button
                            className="add ms-1"
                            onClick={() => increaseProd(prod, i)}
                          >
                            <Plus />
                          </button>
                        </Col>
                        <Col
                          xs={4}
                          className="d-flex flex-column justify-content-center align-items-end"
                        >
                          <span className="cart-item-price font-montserrat">
                            {prod.totalPrice}
                          </span>
                          <span className="font-montserrat text-muted text-tiny">
                            ({prod?.qty} X {prod.unitPrice})
                          </span>
                        </Col>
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
                      </Row>
                    </Col>
                  ))}
                  <Col className="subtotal-container p-0 d-flex flex-column justify-content-between">
                    <Row className="mx-0 w-100 px-0 mx-0 mt-3">
                      <Col
                        xs={8}
                        className="d-flex flex-column justify-content-center"
                      >
                        <span className="subtotal-title font-montserrat">
                          Subtotal
                        </span>
                      </Col>
                      <Col
                        xs={4}
                        className="d-flex align-items-center justify-content-end"
                      >
                        <span className="subtotal-price text-primary font-montserrat">
                          {subTotal}
                        </span>
                      </Col>
                    </Row>
                    <Col xs={12} className="checkout-btn">
                      {userType === "Customer" ? (
                        <InsetButton disabled={orderLoading} onClick={handleCreateOrder}>
                          Make Order {orderLoading && <Spinner size={"sm"}/>}
                        </InsetButton>
                      ) : (
                        <InsetButton
                          onClick={() =>
                            toast.error("Please login via a Customer")
                          }
                        >
                          Make Order
                        </InsetButton>
                      )}
                    </Col>
                  </Col>
                </Row>
              ) : (
                <Image
                  src={DetailSideImage}
                  alt="logo-img"
                  className="detail-side-image my-5"
                />
              )}
            </Col>
          </Row>
        </Tab.Container>
      )}
      {items && totalItems && totalItems > 0 ? (
        <div className="d-lg-none d-flex flex-column small-screen-cart">
          {items.map((prod, i) => (
            <Row className="mx-0 w-100 mt-2" key={i}>
              <Col xs={4}>
                <span className="item-name font-montserrat ms-2">
                  {prod.menuName} ({prod.name})
                </span>
              </Col>
              <Col
                xs={4}
                className="btn-control-container d-flex justify-content-between mx-auto align-items-center font-montserrat px-0"
              >
                <button
                  className="text-inifo remove me-1"
                  onClick={() => decreaseProd(prod, i)}
                >
                  <Dash />
                </button>
                <span className="text-primary">{prod.qty}</span>
                <button
                  className="add ms-1"
                  onClick={() => increaseProd(prod, i)}
                >
                  <Plus />
                </button>
              </Col>
              <Col
                xs={4}
                className="d-flex justify-content-end align-items-center"
              >
                <span className="cart-item-price font-montserrat">
                  {prod.totalPrice}
                </span>
              </Col>
              <span className="item-name font-montserrat ms-2">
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
              </span>
            </Row>
          ))}
          <Col className="subtotal-container p-0 d-flex flex-column justify-content-between">
            <Row className="mx-0 w-100 px-0 m-0">
              <Col xs={9} className="d-flex align-items-center">
                <span className="subtotal-title font-montserrat">Subtotal</span>
              </Col>
              <Col
                xs={3}
                className="d-flex align-items-center justify-content-end"
              >
                <span className="subtotal-price text-primary font-montserrat">
                  {subTotal}
                </span>
              </Col>
            </Row>
            <Col xs={12} className="checkout-btn">
              {userType === "Restaurant" ? (
                <InsetButton
                  onClick={() => toast.error("Please login via a Customer")}
                >
                  Checkout
                </InsetButton>
              ) : (
                <Link href="/checkout">
                  <InsetButton>Checkout</InsetButton>
                </Link>
              )}
            </Col>
          </Col>
        </div>
      ) : null}
    </Container>
  );
}

export default DetailLayout;
