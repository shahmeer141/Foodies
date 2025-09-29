"use client";
import React, { useContext } from "react";
import { FoodiesLogo } from "@/assets/images/index";
import Image from "next/image";
import Link from "next/link";
import { Col, Dropdown, Row } from "react-bootstrap";
import { KeyFill, List, LockFill, PersonFill } from "react-bootstrap-icons";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import { useRouter } from "next/navigation";
import "../styles/style.css";
import { NoImage } from "@/assets/images";
import UserContext from "@/contexts/UserContext";




function Header({ handleCollapsedChange }) {
  const { userData, setUserFlag } = useContext(UserContext);
 

  const {
    setIsAuthenticated,

    setAuthFlag,
  } = useAuth();

  const router = useRouter();

  const handleLogout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
    setAuthFlag((pre) => !pre);
    router.push("/admin/auth/login");
  };

  const handleChangePassword = () => {
    router.push("/admin/change-password");
  };

  const handleUpdateProfile = () => {
    router.push("/admin/update-profile");
  };



  return (
    <div className="p-0 header">
      <Row className="mx-0 bg-white h-100 d-flex justify-content-between align-items-center">
        <Col
          className="d-flex align-items-center justify-content-start ms-4"
        >
          <div className="logo-container-admin m-2 py-1">
            <Link href="/">
              <Image src={FoodiesLogo} alt="FoodiesLogo" className="logo" />
            </Link>
          </div>
          <List className="menu-icon mt-4 ps-1" onClick={handleCollapsedChange} />
        </Col>
        <Col className="d-flex justify-content-end align-items-center">
          <div className="image-avatar" >
            <Image
              src={
                userData?.avatar
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${userData?.avatar}`
                  : NoImage
              }
              alt="avatar"
              className="avatar me-2"
              width={50}
              height={50}
            />
          </div>
          <Dropdown className="d-inline mx-sm-2 mx-1">
            <Dropdown.Toggle
              as={"p"}
              id="dropdown-autoclose-true"
              className="pop-btn me-md-4 me-1"
            >
              {userData?.name}
            </Dropdown.Toggle>

            <Dropdown.Menu className="menu">
              <Dropdown.Item >
                <div className="dropdown-item" onClick={handleChangePassword}>
                  <LockFill className="me-2" />
                  Change Password
                </div>
              </Dropdown.Item>
              <Dropdown.Item >
                <div className="dropdown-item" onClick={handleUpdateProfile} >
                  <PersonFill className="me-2" />
                  Update Profile
                </div>
              </Dropdown.Item>
              <div onClick={handleLogout} className="logout-tab dropdown-item">
                <KeyFill className="key-icon me-2" />
                Logout
              </div>
            </Dropdown.Menu>
          </Dropdown>
        </Col>
      </Row>
    </div>
  );
}

export default Header;
