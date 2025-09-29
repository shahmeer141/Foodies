import React, { useEffect, useState } from "react";
import { Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import InsetButton from "@/components/Button/InsetButton";
import AuthCard from "../../components/auth-card/container/AuthCard";
import Link from "next/link";
import { useFormik } from "formik";
import * as yup from "yup";
import { useRouter } from "next/navigation";

import FileUploader from "@/components/ImageUploader";
import "../styles/style.css";
import { AuthAPI } from "@/axiosConfig";

function Register() {
  const initialValues = {
    name: "",
    email: "",
    profile_image: "",
    contact_number: "",
    password: "",
    retype_password: "",
    address: "",
    role: "Customer",
  };
  const validationSchema = yup.object().shape({
    name: yup.string().required("Name is Required"),
    email: yup
      .string()
      .email("Please enter a valid email address.")
      .required("Email is Required"),
    contact_number: yup.string().required("Contact number is Required."),
    address: yup.string().required("Address is Required."),
    password: yup
      .string()
      .min(8, "Password must be at least 8 characters long.")
      .required("Password is Required."),
    retype_password: yup
      .string()
      .oneOf([yup.ref("password"), null], "Passwords do not match.")
      .required("Confirm password is Required."),
  });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [otpValues, setOtpValues] = useState("");
  const handleClose = () => setShow(false);

  const [localOtp, setLocalOtp] = useState(null);

  const handleSignUp = async (values) => {
    try {
      setLoading(true);
      const response = await AuthAPI.handleSignUpApi(values);
      if (response && response.code === 200) {
        setLocalOtp(values.email);
        localStorage.setItem("otpEmail", values.email);
        setOtpValues("");
        setShow(true);
        setLoading(false);
        formik.handleReset();
      } else setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleSignUp,
  });

  const handleVerifyOTP = async () => {
    try {
      setLoadingOtp(true);
      const data = {
        email: localOtp ? localOtp : null,
        otp: otpValues,
      };
      if (!data.email || !otpValues) {
        setLoadingOtp(false);
        setOtpValues("");
        toast.error("Invalid Parameters");
        return;
      }
      const response = await AuthAPI.handleVerifyOtpApi(data);
      if (response && response.code === 200) {
        setLoadingOtp(false);
        localStorage.removeItem("otpEmail");
        router.push("/auth/login");
      } else setLoadingOtp(false);
    } catch (error) {
      setLoadingOtp(false);
      console.log(error);
    }
  };

  useEffect(() => {
    const otpEmail = window.localStorage.getItem("otpEmail");
    if (otpEmail) {
      setLocalOtp(otpEmail);
      setShow(true);
    }
  }, []);

  const router = useRouter();

  return (
    <>
      <AuthCard>
        <Row className="mx-0 d-flex flex-column bg-white register-card">
          <Col className="text-center">
            <p className="signup-title mt-5  font-museo-normal">Signup Now</p>
          </Col>
          <Col
            xxl={9}
            xl={8}
            lg={10}
            md={10}
            sm={10}
            xs={12}
            className="mx-auto"
          >
            <Form onSubmit={formik.handleSubmit}>
              <Row className="mx-0 d-flex flex-column">
                <Col className="mb-3">
                  <Input
                    label="Name"
                    type="text"
                    name="name"
                    required={true}
                    onChange={formik.handleChange}
                    value={formik.values.name}
                    placeholder="Enter Name"
                    onBlur={formik.handleBlur}
                        error={
                          formik.touched.name &&
                          formik.errors.name &&
                          formik.errors.name
                        }
                  />
                </Col>
                <Col className="mb-3">
                  <Input
                    label="Email"
                    type="email"
                    name="email"
                    required={true}
                    onChange={formik.handleChange}
                    value={formik.values.email}
                    placeholder="Enter Email Address"
                    onBlur={formik.handleBlur}
                        error={
                          formik.touched.email &&
                          formik.errors.email &&
                          formik.errors.email
                        }
                  />
                </Col>
                <Col className="upload-image-container mt-3">
                  <FileUploader
                    onFileReady={(e) =>
                      formik.setFieldValue("profile_image", e)
                    }
                    name="profile_image"
                    isUploadButton
                  />
                </Col>
                <Col className="mt-4">
                  <Row>
                    <Col sm={6} xs={12}>
                      <Input
                        label="Contact Number"
                        type="tel"
                        name="contact_number"
                        required={true}
                        onChange={formik.handleChange}
                        value={formik.values.contact_number}
                        placeholder="Enter Contact Number"
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.contact_number &&
                          formik.errors.contact_number &&
                          formik.errors.contact_number
                        }
                      />
                    </Col>
                    <Col sm={6} xs={12}>
                      <Input
                        label="Address"
                        type="text"
                        name="address"
                        required={true}
                        onChange={formik.handleChange}
                        value={formik.values.address}
                        placeholder="Enter Address"
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.address &&
                          formik.errors.address &&
                          formik.errors.address
                        }
                      />
                    </Col>
                    <Col sm={6} xs={12}>
                      <Input
                        label="Password"
                        type="password"
                        name="password"
                        required={true}
                        onChange={formik.handleChange}
                        value={formik.values.password}
                        placeholder="Enter Password"
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.password &&
                          formik.errors.password &&
                          formik.errors.password
                        }
                      />
                    </Col>
                    <Col className="mb-3 text-start">
                      <Input
                        label="ConfirmPassword"
                        type="password"
                        name="retype_password"
                        required={true}
                        showToggle={false}
                        onChange={formik.handleChange}
                        value={formik.values.retype_password}
                        placeholder="Enter Confirm Password"
                        onBlur={formik.handleBlur}
                          error={
                          formik.touched.retype_password &&
                          formik.errors.retype_password &&
                          formik.errors.retype_password
                        }
                      />
                    </Col>
                  </Row>
                  <div>
                    <InsetButton
                      className="signup-button font-montserrat p-3 w-100 mt-2"
                      type={"submit"}
                      disabled={loading}
                    >
                      Sign Up Now
                      {loading && (
                        <Spinner
                          size="sm"
                          animation="border"
                          variant="light"
                          className="ms-2"
                        />
                      )}
                    </InsetButton>
                  </div>
                </Col>
              </Row>
            </Form>
          </Col>

          <Col>
            <p className="already mt-4 mb-5 text-center ">
              Already have an Account? <Link href="/auth/login">Login Now</Link>
            </p>
          </Col>
        </Row>

        {/*  otp popup */}
        <Modal
          show={show}
          onHide={handleClose}
          backdrop="static"
          keyboard={false}
        >
          <Modal.Header closeButton>
            <Modal.Title className="modal-title">
              
              Verify Your Email
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {localOtp && (
              <p className="py-0 my-0 mb-2">
                <span className="fw-bold">OTP Sent To :</span> {localOtp}
              </p>
            )}
            <Form.Group
              className="mb-3 text-start"
              controlId="formBasicPassword"
            >
              <Form.Label>
                <p className="signup-label my-0 font-montserrat">
                  OTP <span className="required"> * </span>
                </p>
              </Form.Label>
              <Input
                type="text"
                placeholder=" Enter Your OTP here"
                value={otpValues}
                onChange={(e) => setOtpValues(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <InsetButton
              variant="primary"
              onClick={handleVerifyOTP}
              className="modal-button"
              disabled={loadingOtp}
            >
              Submit
              {loadingOtp && (
                <Spinner
                  size="sm"
                  animation="border"
                  variant="light"
                  className="ms-2"
                />
              )}
            </InsetButton>
          </Modal.Footer>
        </Modal>
      </AuthCard>
    </>
  );
}

export default Register;
