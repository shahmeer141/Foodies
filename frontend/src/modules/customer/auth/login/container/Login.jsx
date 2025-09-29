import React, { useContext, useState } from "react";
import { Col, Form, Modal, Row, Spinner } from "react-bootstrap";
import Link from "next/link";
import Input from "@/components/InputField/Input";
import InsetButton from "@/components/Button/InsetButton";
import { useAuth } from "@/hooks/AuthContext/AuthContext";
import { useFormik } from "formik";
import * as yup from "yup";
import "../styles/style.css";
import { useRouter } from "next/navigation";
import AuthCard from "../../components/auth-card/container/AuthCard";
import UserContext from "@/contexts/UserContext";
import { AuthAPI } from "@/axiosConfig";
function Login() {
  const { setAuthFlag } = useAuth();
  const { setUserFlag } = useContext(UserContext);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const initialValues = {
    email: "",
    password: "",
  };
  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email("Enter vaild Email")
      .required("Email is Required"),
    password: yup.string().required("Password is Required"),
  });

  const handleLogin = async (values) => {
    setIsLoading(true);
    try {
      const response = await AuthAPI.handleLoginApi(values);
      if (response && response.code === 200) {
        setIsLoading(false);
        const otpEmail = response.data.otp;
        const user = response.data.userObject;

        if (otpEmail) {
          setLocalOtp(otpEmail);
          setShow(true);
        } else if (user) {
          let userObj = {
            accessToken: response.data.token,
            user: user,
          };
          localStorage.setItem("user-session", JSON.stringify(userObj));
          setUserFlag((pre) => !pre);
          setAuthFlag((pre) => !pre);
          if (user?.role == "Customer") {
            router.push("/customer/my-profile");
          } else if (user?.role == "Restaurant") {
            router.push("/restaurant/my-profile");
          }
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

  const [show, setShow] = useState(false);
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [otpValues, setOtpValues] = useState("");
  const handleClose = () => setShow(false);

  const [localOtp, setLocalOtp] = useState(null);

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
        setShow(false);
        setOtpValues("");
      } else setLoadingOtp(false);
    } catch (error) {
      setLoadingOtp(false);
      console.log(error);
    }
  };

  return (
    <>
      <AuthCard>
        <Row className="mx-0 d-flex flex-column bg-white login-card">
          <Col className="text-center ">
            <p className="login-title mt-5 font-museo-normal">
              Login To Foodies
            </p>
          </Col>
          <Col
            xxl={7}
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
                    label="Email Address"
                    type="text"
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
                <Col className="mb-2">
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
                <Col>
                  <Row>
                    <Col>
                      <Link
                        href="/auth/forgot-password"
                        className="forget-password "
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
                        className="ms-2"
                        variant="light"
                      />
                    )}
                  </InsetButton>
                </Col>
              </Row>
            </Form>
          </Col>

          <Col>
            <p className="already mt-4 mb-5 text-center font-montserrat">
              Do not Have an Account ?{" "}
              <Link href="/auth/register">Signup Now</Link>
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
              {" "}
              Verify Your Email
            </Modal.Title>{" "}
          </Modal.Header>{" "}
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
                  OTP <span className="required"> * </span>{" "}
                </p>{" "}
              </Form.Label>{" "}
              <Input
                type="text"
                placeholder=" Enter Your OTP here"
                value={otpValues}
                onChange={(e) => setOtpValues(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>{" "}
          <Modal.Footer>
            <InsetButton
              variant="primary"
              onClick={handleVerifyOTP}
              className="modal-button"
              disabled={loadingOtp}
            >
              Submit{" "}
              {loadingOtp && (
                <Spinner
                  size="sm"
                  animation="border"
                  variant="light"
                  className="ms-2"
                />
              )}{" "}
            </InsetButton>
          </Modal.Footer>
        </Modal>
      </AuthCard>
    </>
  );
}

export default Login;
