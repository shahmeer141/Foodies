"use client";
import React, { useState } from "react";
import { Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import InsetButton from "@/components/Button/InsetButton";
import Input from "@/components/InputField/Input";
import "../styles/style.css";
import AuthCard from "../../components/auth-card/container/AuthCard";
import { useFormik } from "formik";
import * as yup from "yup";
import { AuthAPI } from "@/axiosConfig";
import { useRouter } from "next/navigation";

function Forgot() {
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const initialValues = {
    email: "",
  };

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Invalid email format")
      .required("Email is required"),
  });

  const handleForget = async (values) => {
    setIsLoading(true);
    try {
      const response = await AuthAPI.handleForgetPasswordApi(values);
      if (response && response.code === 200) {
        setIsLoading(false);
        setLocalOtp(values.email);
        setOpenReset(true);
      } else setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleForget,
  });

  const [openReset, setOpenReset] = useState(false);
  const [isResetLoading, setIsResetLoading] = useState(false);

  const [localOtp, setLocalOtp] = useState(null);

  //  reset formik control

  const handleReset = async (values) => {
    try {
      setIsResetLoading(true);
      const data = { password: values.password, email: localOtp, pin: values.pin };
      const response = await AuthAPI.handleVerifyForgotPasswordLinkApi(data);
      if (response && response.code === 200) {
        setIsResetLoading(false);
        router.push("/auth/login");
      } else setIsResetLoading(false);
    } catch (error) {
      console.log(error);
      setIsResetLoading(false);
    }
  };

  const initialValuesReset = {
    pin: "",
    password: "",
    retype_password: "",
  };

  const validationResetSchema = yup.object().shape({
    pin: yup.string().required("OTP is Required."),
    password: yup
      .string()
      .min(8, "Password must be at least 8 characters long.")
      .required("Password is Required."),
    retype_password: yup
      .string()
      .oneOf([yup.ref("password"), null], "Passwords do not match.")
      .required("Confirm password is required."),
  });

  const formikReset = useFormik({
    initialValues: initialValuesReset,
    validationSchema: validationResetSchema,
    onSubmit: handleReset,
  });
  return (
    <AuthCard>
      <Row className="mx-0 d-flex flex-column bg-white forget-card">
        <Col className="text-center">
          <p className="forget-title mt-5 font-museo-normal">Forgot Password</p>
        </Col>
        <Col xl={7} md={8} sm={10} className="mx-auto">
          <Form onSubmit={formik.handleSubmit}>
            <Row className="mx-0 d-flex flex-column">
              <Col>
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  required={true}
                  onChange={formik.handleChange}
                  value={formik.values.email}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your email"
                />
                {formik.touched["email"] && formik.errors["email"] && (
                  <span className="field-error">{formik.errors["email"]}</span>
                )}
              </Col>
              <Col>
                <InsetButton
                  className="forget-button font-montserrat p-3 w-100 mt-2"
                  type="submit"
                  disabled={isLoading}
                >
                  Submit
                  {isLoading && (
                    <Spinner size="sm" animation="border" variant="light" />
                  )}
                </InsetButton>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>

      {/*  Reset password Modal */}
      <Modal
        show={openReset}
        onHide={() => setOpenReset(false)}
        backdrop="static"
        keyboard={false}
      >
        <Form onSubmit={formikReset.handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title className="modal-title">
              {" "}
              Reset Password
            </Modal.Title>{" "}
          </Modal.Header>{" "}
          <Modal.Body>
            <Row>
              {localOtp && (
                <Col xs={12}>
                  <p className="py-0 my-0 mb-2">
                    <span className="fw-bold">OTP Sent To :</span> {localOtp}
                  </p>
                </Col>
              )}
              <Col xs={12} className="mt-2">
                <Input
                  label="OTP"
                  type="text"
                  name="pin"
                  required={true}
                  onChange={formikReset.handleChange}
                  value={formikReset.values.pin}
                  placeholder="Enter Your OTP here"
                  error={
                    formikReset.touched.pin &&
                    formikReset.errors.pin &&
                    formikReset.errors.pin
                  }
                />
              </Col>
              <Col xs={12} className="mt-2">
                <Input
                  label="New Password"
                  type="password"
                  name="password"
                  required={true}
                  onChange={formikReset.handleChange}
                  value={formikReset.values.password}
                  placeholder="Enter Password"
                  error={
                    formikReset.touched.password &&
                    formikReset.errors.password &&
                    formikReset.errors.password
                  }
                />
              </Col>
              <Col xs={12} className="mb-3 mt-2 text-start">
                <Input
                  label="Confirm Password"
                  type="password"
                  name="retype_password"
                  required={true}
                  onChange={formikReset.handleChange}
                  value={formikReset.values.retype_password}
                  placeholder="Enter confirm password"
                  onBlur={formikReset.handleBlur}
                />{" "}
                {formikReset.touched["retype_password"] &&
                  formikReset.errors["retype_password"] && (
                    <span className="field-error">
                      {" "}
                      {formikReset.errors["retype_password"]}{" "}
                    </span>
                  )}{" "}
              </Col>{" "}
            </Row>
          </Modal.Body>{" "}
          <Modal.Footer>
            <InsetButton
              variant="primary"
              className="modal-button"
              disabled={isResetLoading}
              type="submit"
            >
              Submit{" "}
              {isResetLoading && (
                <Spinner
                  size="sm"
                  animation="border"
                  variant="light"
                  className="ms-2"
                />
              )}{" "}
            </InsetButton>
          </Modal.Footer>
        </Form>
      </Modal>
    </AuthCard>
  );
}

export default Forgot;
