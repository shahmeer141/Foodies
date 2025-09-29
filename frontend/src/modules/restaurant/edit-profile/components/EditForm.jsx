"use client";
import React, { useContext, useEffect, useRef, useState } from "react";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import * as yup from "yup";
import "../styles/style.css";
import InsetButton from "@/components/Button/InsetButton";
import { useFormik } from "formik";
import UserContext from "@/contexts/UserContext";
import { AuthAPI } from "@/axiosConfig";
import FileUploader from "@/components/ImageUploader";


function EditForm({ loading }) {

  const { userData, setUserFlag } = useContext(UserContext);
  const [isLoading, SetIsLoading] = React.useState(false)


  const initialValues = {
    name: "",
    email: "",
    contact_number: "",
    public_key: "",
    secret_key: "",
    address: "",

  };
  const validationSchema = yup.object().shape({
    name: yup.string().required("Restaurant name is required"),

    email: yup.string().email("Invalid email address").required("email is required"),

    contact_number: yup.string().required("Contact number is required"),

    address: yup.string().required("Address is Required"),

    public_key: yup
      .string()
      .required("Public Key is required")
      .matches(/^pk_(test|live)_[A-Za-z0-9]{20,}$/, "Invalid Stripe public key"),

    secret_key: yup
      .string()
      .required("Secret Key is required")
      .matches(/^sk_(test|live)_[A-Za-z0-9]{20,}$/, "Invalid Stripe secret key"),

  });

  useEffect(() => {
    if (userData) {
      formik.setFieldValue("name", userData.name)
      formik.setFieldValue("email", userData.email)
      formik.setFieldValue("contact_number", userData.contact_number)
      formik.setFieldValue("address",userData.address)
      formik.setFieldValue("public_key", userData.public_key)
      formik.setFieldValue("secret_key", userData.secret_key)
    }

  }, [userData])

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      SetIsLoading(true);
      try {
        const response = await AuthAPI.handleUpdateProfileApi(values);
        if (response && response.code == 200) {
          setUserFlag((pre) => !pre);
        }
      } catch (error) {
        console.log(error)
      } finally {
        SetIsLoading(false)
      }
    }
  })

  return (
    <form onSubmit={formik.handleSubmit}>
      {loading ? (
        <Row>
          <Col
            xs={12}
            className="d-flex justify-content-center align-items-center my-5"
          >
            <Spinner size="lg" variant="primary" />
          </Col>
        </Row>
      ) : (
        <>
          <Row>
            <Col>
              <p className="edit-profile-title mt-5 ms-4">Edit Profile</p>
            </Col>
          </Row>
          <Row className="m-2">
            <Col lg={6} md={6} sm={12} xs={12} className="my-2">
              <Input
                placeholder="Enter restaurant name"
                label="Restaurant Name"
                name="name"
                required={true}
                onChange={formik.handleChange}
                value={formik.values.name}
                error={
                  formik.touched.name &&
                  formik.errors.name &&
                  formik.errors.name
                }
              />
            </Col>
            <Col lg={6} md={6} sm={12} xs={12}>
              <Input
                placeholder="Enter contact number"
                label="Contact Number"
                name="contact_number"
                required={true}
                onChange={formik.handleChange}
                value={formik.values.contact_number}
                error={
                  formik.touched.contact_number &&
                  formik.errors.contact_number &&
                  formik.errors.contact_number
                }
              />
            </Col>
            <Col lg={6} md={6} sm={12} xs={12}>
              <Input
                placeholder="Enter email address"
                label="Email Address"
                name="email"
                required={true}
                onChange={formik.handleChange}
                value={formik.values.email}
                error={
                  formik.touched.email &&
                  formik.errors.email &&
                  formik.email
                }
              />
            </Col>
            <Col lg={6} md={6} sm={12} xs={12}>
              <Input
                placeholder="Enter Location"
                label="Location"
                name="address"
                required={true}
                onChange={formik.handleChange}
                value={formik.values.address}
                error={
                  formik.touched.address &&
                  formik.errors.address &&
                  formik.address
                }
              />
            </Col>
            <Col lg={6} md={6} sm={12} xs={12}>
              <Input
                placeholder="Enter Stripe public key"
                label="Public key"
                name="public_key"
                required={true}
                onChange={formik.handleChange}
                value={formik.values.public_key}
                error={
                  formik.touched.public_key && formik.errors.public_key
                }
              />
            </Col>
            <Col lg={6} md={6} sm={12} xs={12}>
              <Input
                placeholder="Enter Stripe Secret key"
                label="Secret key"
                name="secret_key"
                required={true}
                onChange={formik.handleChange}
                value={formik.values.secret_key}
                error={
                  formik.touched.secret_key && formik.errors.secret_key
                }
              />
            </Col>
            <Col className="border-bottom mt-2 mx-2">
              <FileUploader />
            </Col>
          </Row>
          <Row >
            <Col
              xl={3}
              lg={4}
              md={4}
              sm={5}
              xs={10}
              className="d-flex my-3 px-2 text-end profile-save-btn ms-auto"
            >
              <InsetButton
                className=" font-montserrat w-100 "
                type="submit"
                disabled={
                  (userData?.name == formik.values.name &&
                    userData?.email == formik.values.email &&
                    userData?.contact_number == formik.values.contact_number &&
                    userData?.public_key === formik.values.public_key &&
                    userData?.secret_key === formik.values.secret_key) || isLoading

                }
              >
                Save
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

        </>
      )}
    </form>
  );
}

export default EditForm;
