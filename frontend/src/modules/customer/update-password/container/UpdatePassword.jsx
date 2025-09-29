"use client";
import React, { useContext } from "react";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import InsetButton from "@/components/Button/InsetButton";
import { useFormik } from "formik";
import * as yup from "yup";
import Input from "@/components/InputField/Input";
import "../styles/style.css";
import { AuthAPI } from "@/axiosConfig";
import UserContext from "@/contexts/UserContext";

function UpdatePassword() {
  const { setUserFlag } = useContext(UserContext);
  const [isLoading, setIsLoading] = React.useState(false);

  const initialValues = {
    current_password: "",
    new_password: "",
    cPassword: "",
  };

  const validationSchema = yup.object().shape({
    current_password: yup.string().required("Current Password is Required."),
    new_password: yup
      .string()
      .min(8, "Password must be at least 8 characters.")
      .required("New Password is Required."),
    cPassword: yup
      .string()
      .min(8, "Password must be at least 8 characters.")
      .oneOf([yup.ref("new_password"), null], "Passwords must match.")
      .required("Confirm Password is Required."),
  });

  const handleUpdate = async (values) => {
    let data = {
      current_password: values.current_password,
      new_password: values.new_password,
    };
    setIsLoading(true);
    try {
      const response = await AuthAPI.handleUpdateProfileApi(data);
      if (response && response.code === 200) {
        setUserFlag((pre) => !pre);
        formik.handleReset();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleUpdate,
  });

  return (
    <>
      <Row>
        <Col className="ms-4">
          <p className="form-heading">UPDATE PASSWORD</p>
        </Col>

        <Row className="d-flex flex-column">
          <Col
            lg={7}
            md={12}
            sm={12}
            xs={12}
            className="ms-4 mt-2 border pt-3 pb-5"
          >
            <Form onSubmit={formik.handleSubmit}>
              <Row className="mx-0 d-flex flex-column">
                <Col className="mb-3 text-start">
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
                <Col className="mb-3 text-start">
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
                  {formik.touched["new_password"] &&
                    formik.errors["new_password"] && (
                      <span className="field-error">
                        {formik.errors["new_password"]}
                      </span>
                    )}
                </Col>
                <Col className="mb-3 text-start">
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
                <Col className="mt-2">
                  <InsetButton
                    type="submit"
                    className="font-montserrat p-3 w-100 mt-2"
                    disabled={isLoading}
                  >
                    Update Password
                    {isLoading && (
                      <Spinner
                        size="sm"
                        animation="border"
                        variant="light"
                        className="ms-2"
                      />
                    )}
                  </InsetButton>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
      </Row>
    </>
  );
}

export default UpdatePassword;
