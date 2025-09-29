"use client";
import { useContext, useState } from "react";
import Modal from "react-bootstrap/Modal";
import React from "react";
import InsetButton from "@/components/Button/InsetButton";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import "../styles/style.css";
import ThemeButton from "@/components/Button/ThemeButton";
import Link from "next/link";
import { useFormik } from "formik";
import * as yup from "yup";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import UserContext from "@/contexts/UserContext";
import { AuthAPI } from "@/axiosConfig";

function LoginModal() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [isLoading, setIsLoading] = useState(false);

  const { setAuthFlag } = useAuth();
  const { setUserFlag } = useContext(UserContext);

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Invalid email format")
      .required("Email is required"),
    password: yup.string().required("Password is required"),
  });

  const handleLogin = async (values) => {
    setIsLoading(true);
    try {
      const response = await AuthAPI.handleLoginApi(values);
      if (response && response.code === 200) {
        setIsLoading(false);
        const user = response.data.userObject;
        if (user) {
          let userObj = {
            accessToken: response.data.token,
            user: user,
          };
          localStorage.setItem("user-session", JSON.stringify(userObj));
          setUserFlag((pre) => !pre);
          setAuthFlag((pre) => !pre);
          handleClose();
        } else {
          localStorage.clear();
          window.location.replace("/auth");
        }
      } else setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleLogin,
  });

  return (
    <>
      <div>
        <ThemeButton onClick={handleShow} className="login-btn mt-3">
          <span className="theme-btn fs-6">Have an account? Login</span>
        </ThemeButton>
      </div>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        className="mt-5"
      >
        <Modal.Header closeButton>
          <Modal.Title className="login-title">Login to Foodies</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={formik.handleSubmit}>
            <Row className="mx-0 d-flex flex-column">
              <Col className="mb-3">
                <Input
                  label="Email Address"
                  type="text"
                  name="email"
                  required={true}
                  onChange={formik.handleChange}
                  value={formik.values.email}
                  placeholder="Enter your email"
                  onBlur={formik.handleBlur}
                />
                {formik.touched["email"] && formik.errors["email"] && (
                  <span className="field-error">{formik.errors["email"]}</span>
                )}
              </Col>
              <Col className="mb-2">
                <Input
                  label="Password"
                  type="password"
                  name="password"
                  required={true}
                  onChange={formik.handleChange}
                  value={formik.values.password}
                  placeholder="Enter your password"
                  onBlur={formik.handleBlur}
                />
                {formik.touched["password"] && formik.errors["password"] && (
                  <span className="field-error">
                    {formik.errors["password"]}
                  </span>
                )}
              </Col>
              <Col>
                <Row>
                  <Col>
                    <Link
                      href="/auth/forgot-password"
                      className="forget-password"
                    >
                      <p className="forget-password text-end font-montserrat">
                        Forgot Password?
                      </p>
                    </Link>
                  </Col>
                </Row>
                <InsetButton
                  className="login-button font-montserrat p-3 w-100 mt-2"
                  type="submit"
                  disabled={isLoading}
                >
                  Login Now
                  {isLoading && (
                    <Spinner
                      size="sm"
                      animation="border"
                      className="ms-1"
                      variant="light"
                    />
                  )}
                </InsetButton>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default LoginModal;