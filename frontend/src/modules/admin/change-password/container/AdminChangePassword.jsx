"use client";
import React, { useContext } from "react";
import "../styles/style.css";
import { Spinner, Col, Form, Row } from "react-bootstrap";
import * as yup from "yup";
import { useFormik } from "formik";
import Input from "@/components/InputField/Input";
import InsetButton from "@/components/Button/InsetButton";
import UserContext from "@/contexts/UserContext";
import { AdminAPI } from "@/axiosConfig";


function ChangePassword() {
  const{setUserFlag}= useContext(UserContext)
  const [isLoading,setIsLoading]= React.useState(false)

  const initialValues = {
    current_password: "",
    new_password: "",
    cPassword: "",
  };

  const validationSchema = yup.object().shape({
    current_password: yup.string().required("Current password is required."),
    new_password: yup
      .string()
      .min(8, "Password must be at least 8 characters.")
      .required("New password is required."),
    cPassword: yup
      .string()
      .min(8, "Password must be at least 8 characters.")
      .oneOf([yup.ref("new_password"), null], "Passwords must match.")
      .required("Confirm password is required."),
  });

  const handleUpdate = async (values) => {
    const data = {
      current_password: values.current_password,
      new_password: values.new_password,
    };
    setIsLoading(true);
    try {
      const response = await AdminAPI.handleChangePasswordAdmin(data)
      if (response?.data?.code === 200 || response?.code === 200) {
        setUserFlag((pre) => !pre);
        formik.handleReset();
      }
    } catch (error) {
      console.log(error);
    }finally {
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleUpdate,
  });

  return (
    <div className="admin-form">
      <Row className="mx-0 login-form-container px-2">
        <Col className="content d-flex flex-column align-item-center login-form mt-4">
          <Col>
            <p className="login-title mt-2">Change Password</p>
          </Col>
          <Form onSubmit={formik.handleSubmit}>
            <Row>
              <Col lg={6} md={6} sm={6} xs={6} className="mb-3 text-start">
                <Input
                  label="Current Password"
                  type="password"
                  name="current_password"
                  required={true}
                  onChange={formik.handleChange}
                  value={formik.values.current_password}
                  placeholder="Enter your current password"
                  error={
                    formik.touched.current_password &&
                    formik.errors.current_password &&
                    formik.errors.current_password
                  }
                />
              </Col>
              <Col lg={6} md={6} sm={6} xs={6} className="mb-3 text-start">
                <Input
                  label="New Password"
                  type="password"
                  name="new_password"
                  required={true}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.new_password}
                  placeholder="Enter new password"
                />
                {formik.touched.password && formik.errors.password && (
                  <span className="field-error">{formik.errors.password}</span>
                )}
              </Col>
              <Col lg={6} md={6} sm={6} xs={6} className="mb-3 text-start">
                <Input
                  label="Confirm Password"
                  type="password"
                  name="cPassword"
                  required={true}
                  showToggle={false}
                  onChange={formik.handleChange}
                  value={formik.values.cPassword}
                  placeholder="Enter confirm password"
                  error={
                    formik.touched.cPassword &&
                    formik.errors.cPassword &&
                    formik.errors.cPassword
                  }
                />
              </Col>
              
              <Row className="d-flex mb-4 justify-content-end">
                <Col lg={2} md={2} sm={2} xs={2} className="mb-4 mt-4">
                  <InsetButton
                    type="submit"
                    className=" inside-button2 font-montserrat p-3 mt-2"
                    disabled={isLoading}
                  >
                    Change Password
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
            </Row>
          </Form>
        </Col>
      </Row>
    </div>
  );
}

export default ChangePassword;
