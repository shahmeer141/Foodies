"use client";
import {
  FoodiesLogo,
  NoImage,
  CartIcon,
} from "@/assets/images/index";
import Image from "next/image";
import Link from "next/link";
import React, { useContext, useEffect } from "react";
import {
  Badge,
  Col,
  Container,
  Dropdown,
  Nav,
  Navbar,
  Row,
} from "react-bootstrap";
import { List } from "react-bootstrap-icons";
import "../styles/style.css";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import ThemeButton from "@/components/Button/ThemeButton";
import { useFormik } from "formik";
import UserContext from "@/contexts/UserContext";
import useCartHook from "@/hooks/useCartHook";

function Header() {
  const { isAuthenticated, setIsAuthenticated, userType } = useAuth();
  const { totalItems } = useCartHook();
  const { userData } = useContext(UserContext);
  useEffect(() => { }, [isAuthenticated]);

  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    localStorage.clear()
    setIsAuthenticated((pre) => !pre);
    router.push("/");
  };
  useFormik({ onSubmit: handleLogout });

  return (
    <Container fluid className="p-0 header">
      <Row className="mx-0 bg-white d-flex justify-content-evenly">
        <Col md={3} xs={7} className="d-flex align-items-lg-center align-items-start ms-md-4">
          <div className="logo-container">
            <Link href="/">
              <Image src={FoodiesLogo} alt="foodies" className="logo"/>
            </Link>
          </div>
        </Col>
        <Col md={7} xs={4} className="d-flex justify-content-end align-items-center">
          <Navbar expand="lg">
            <Navbar.Toggle aria-controls="basic-navbar-nav" className="nav-toggle-icon text-white">
              <List />
            </Navbar.Toggle>
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <div className="d-flex align-items-sm-start align-items-lg-center flex-lg-row flex-column mt-lg-0 mt-3">
                  {isAuthenticated && userType == "Customer" && (
                    <div className="me-5 mb-lg-0 mb-2 cart-container">
                      <Link href="/checkout">
                        <Image src={CartIcon} alt="cart-bag" className="cart-icon" />
                        <Badge bg="primary" pill className="cart-badge font-montserrat">
                          {totalItems}
                        </Badge>
                      </Link>
                    </div>
                  )}
                </div>
                {!isAuthenticated && (
                  <>
                    <Link
                      href={pathname.includes("restaurant/auth") ? "/auth/login" : "/auth/login"}
                      className="header-button-link me-2"
                    >
                      <ThemeButton className="me-2 mb-2 mt-2 mb-2 font-montserrat">Login</ThemeButton>
                    </Link>
                    <Link
                      href={pathname.includes("restaurant/auth") ? "/restaurant/auth/register" : "/auth/register"}
                      className="header-button-link me-2"
                    >
                      <ThemeButton className="me-2 mb-2 mt-2 mb-2 font-montserrat">Sign Up</ThemeButton>
                    </Link>
                  </>
                )}
                {isAuthenticated && (
                  <div className="d-flex flex-row me-2 mb-lg-0 mb-2">
                    <Image
                      src={userData?.avatar ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${userData?.avatar}` : NoImage}
                      alt="avatar"
                      className="avatar me-2"
                      width={40}
                      height={40}
                    />
                    <Dropdown className="my-auto">
                      <Dropdown.Toggle id="dropdown-basic font-montserrat">
                        {userData?.name}
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        {userType === "admin" && (
                          <>
                            <Link
                              href="/admin/dashboard"
                              className={`link ${pathname === "/admin/dashboard" ? "active" : ""}`}
                            >
                              <div className="dropdown-item">Admin Dashboard</div>
                            </Link>
                          </>
                        )}
                        {userType === "Restaurant" && (
                          <>
                            <Link
                              href="/restaurant/my-profile"
                              className={`link ${pathname === "/restaurant/my-profile" ? "active" : ""}`}
                            >
                              <div className="dropdown-item">Edit Profile</div>
                            </Link>
                            <Link
                              href="/restaurant/change-password"
                              className={`link ${pathname === "/restaurant/update-password" ? "active" : ""}`}
                            >
                              <div className="dropdown-item">Change Password</div>
                            </Link>
                          </>
                        )}
                        {userType === "Customer" && (
                          <>
                            <Link
                              href="/customer/orders"
                              className={`link ${pathname === "/customer/orders" ? "active" : ""}`}
                            >
                              <div className="dropdown-item">Orders</div>
                            </Link>
                            <Link
                              href="/customer/my-profile"
                              className={`link ${pathname === "/customer/my-profile" ? "active" : ""}`}
                            >
                              <div className="dropdown-item">Edit Profile</div>
                            </Link>
                            <Link
                              href="/customer/update-password"
                              className={`link ${pathname === "/customer/update-password" ? "active" : ""}`}
                            >
                              <div className="dropdown-item">Change Password</div>
                            </Link>
                          </>
                        )}
                        <div className="dropdown-item" onClick={handleLogout}>
                          Logout
                        </div>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                )}
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </Col>
      </Row>
    </Container>
  );
}
export default Header;
