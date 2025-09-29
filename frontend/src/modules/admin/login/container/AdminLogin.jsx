"use client";
import React, { useContext, useState } from "react";
import "../styles/style.css";
import { Spinner, Col, Form, InputGroup, Row, Button } from "react-bootstrap";
import Image from "next/image";
import { FoodiesLogo } from "@/assets/images";
import { PersonFill, LockFill } from "react-bootstrap-icons";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import { useRouter } from "next/navigation";
import UserContext from "@/contexts/UserContext";
import * as yup from "yup";
import { AuthAPI } from "@/axiosConfig";
import { useFormik } from "formik";
import toast from "react-hot-toast";

function AdminLogin() {
  const [loading, setLoading] = useState(false)
  const { setAuthFlag } = useAuth();
  const { setUserFlag } = useContext(UserContext);
  const router = useRouter();

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Enter valid email")
      .required("email is required"),
    password: yup.string().required("password is required"),
  });

  const handleLogin = async (values) => {
    
    try {
       setLoading(true);
      const res = await AuthAPI.handleAdminLogin(values)
       const user = res.data.user;

      if (res) {
        let userObject = {
            accessToken: res.data.accessToken,
            user: user,
        };

        localStorage.setItem("user-session", JSON.stringify(userObject));

        setAuthFlag((prev) => !prev);
        setUserFlag((prev) => !prev);

        if (res?.user?.role === "admin") {
          router.push("/admin/dashboard");
        }
      }
    } catch (error) {
       setLoading(false);
      console.error("Login failed:", error);
      toast.error(error?.response?.data?.message || "Admin login failed.");
    }
}



const formik = useFormik({
  initialValues,
  validationSchema,
  onSubmit: handleLogin,
});
return (
  <div className="admin-form d-flex justify-content-center ">
    <Row className="mx-0 d-flex flex-column align-item-center login-form-container ">
      <Col className="d-flex align-item-center justify-content-center">
        <div className="logo-container">
          <Image src={FoodiesLogo} alt="FoodiesLogo" className="logo" />
        </div>
      </Col>

      <Col className="content d-flex flex-column align-item-center login-form mt-4">
        <Col>
          <p className="login-title mt-2">Login to your account</p>
        </Col>
        <Form onSubmit={formik.handleSubmit}>
          <InputGroup className="mb-2">
            <InputGroup.Text className="input-text">
              <PersonFill className="person-icon " />
            </InputGroup.Text>
            <Form.Control
              placeholder="E-mail Address"
              className="input-group h-50"
              name="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
          </InputGroup>
           {formik.touched.email && formik.errors.email && (
              <div className="text-danger small mb-3">{formik.errors.email}</div>
            )}
          <InputGroup className="mb-2">
            <InputGroup.Text className="input-text">
              <LockFill className="person-icon " />
            </InputGroup.Text>
            <Form.Control
              type="password"
              placeholder="Password"
              className="input-group h-50"
              name="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
          </InputGroup>
           {formik.touched.password && formik.errors.password && (
              <div className="text-danger small mb-3">{formik.errors.password}</div>
            )}
          <Row className="mx-0 d-flex justify-content-center">
            <Col
              lg={6}
              md={6}
              sm={6}
              xs={6}
              className="d-flex justify-content-center"
            >
              <Button
                className="font-montserrat smt-2"
                type="submit"
                disabled={loading}>
                Login
                {loading && (
                  <Spinner
                    size="sm"
                    animation="border"
                    className="ms-2"
                    variant="light"
                  />
                )}
              </Button>
            </Col>
          </Row>
        </Form>

      </Col>
      <Col>
        <p className="admin-login-foter  text-center">2025 Foodies</p>
      </Col>
    </Row>
  </div>
);
}
export default AdminLogin;
