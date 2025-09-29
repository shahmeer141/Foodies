"use client";
import React, { useContext, useEffect } from "react";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import InsetButton from "@/components/Button/InsetButton";
import { useFormik } from "formik";
import * as yup from "yup";
import Input from "@/components/InputField/Input";
import FileUploader from "@/components/ImageUploader";
import UserContext from "@/contexts/UserContext";
import "../styles/style.css";
import { AuthAPI } from "@/axiosConfig";

function EditProfile() {
  const { userData, setUserFlag } = useContext(UserContext);
  const [isLoading, setIsLoading] = React.useState(false);

  const initialValues = {
    name: "",
    email: "",
    contact_number: "",
    address:"",
  };

  const validationSchema = yup.object().shape({
    name: yup.string().required("Name is required"),
    email: yup
      .string()
      .email("Invalid email address")
      .required("Email is required"),
    contact_number: yup.string().required("Contact number is required"),
    address: yup.string().required("Address is required"),
  });

  useEffect(() => {
    if (userData) {
      formik.setFieldValue("name", userData.name);
      formik.setFieldValue("email", userData.email);
      formik.setFieldValue("contact_number", userData?.contact_number);
      formik.setFieldValue("address", userData.address);
    }
  }, [userData]);

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true)
      try {
        const response = await AuthAPI.handleUpdateProfileApi(values);
        if (response && response.code === 200) {
          setUserFlag((pre) => !pre);
        }
      } catch (error) {
        console.log(error);
      }finally{
        setIsLoading(false);
      }
    },
  });

  return (
    <>
      <Row>
        <Col className="ms-4">
          <p className="form-heading">Edit Profile</p>
        </Col>

        <Row className="d-flex flex-column">
          <Col
            lg={7}
            md={12}
            sm={12}
            xs={12}
            className=" ms-4 mt-2 border pt-2 pb-2"
          >
            <Form onSubmit={formik.handleSubmit}>
              <Row className="mx-0 d-flex flex-column">
                <Col className="mb-2">
                  <Input
                    label="Name"
                    type="text"
                    name="name"
                    required={true}
                    onChange={formik.handleChange}
                    value={formik.values.name}
                    placeholder="Enter your name"
                    error={
                      formik.touched.name &&
                      formik.errors.name &&
                      formik.errors.name
                    }
                  />
                </Col>
                <Col className="mb-2">
                  <Input
                    label="Email"
                    type="email"
                    readOnly={true}
                    name="email"
                    required={true}
                    onChange={formik.handleChange}
                    value={formik.values.email}
                    placeholder="Enter email address"
                    error={
                      formik.touched.email &&
                      formik.errors.email &&
                      formik.errors.email
                    }
                  />
                </Col>
                <Col className="mb-2">
                  <Input
                    label="Contact Number"
                    type="tel"
                    name="contact_number"
                    required={true}
                    onChange={formik.handleChange}
                    value={formik.values?.contact_number}
                    placeholder="Enter contact number"
                    error={
                      formik.touched.contact_number &&
                      formik.errors.contact_number &&
                      formik.errors.contact_number
                    }
                  />
                </Col>
                <Col className="mb-2">
                  <Input
                    label="Address"
                    type="text"
                    name="address"
                    required={true}
                    onChange={formik.handleChange}
                    value={formik.values?.address}
                    placeholder="Enter Address"
                    error={
                      formik.touched.address &&
                      formik.errors.address &&
                      formik.errors.address
                    }
                  />
                </Col>
                <Col className="upload-image-container mb-2">
                  <FileUploader />
                </Col>
                <Col className="mt-4">
                  <InsetButton
                    type="submit"
                    className="font-montserrat p-3 w-100 mt-2"
                    disabled={
                      (userData?.name == formik.values.name &&
                      userData?.email == formik.values.email &&
                      userData?.contact_number == formik.values.contact_number &&
                      userData?.address == formik.values.address) || isLoading
                    }
                  >
                    Update Profile
                    {isLoading && (
                      <Spinner
                        size="sm"
                        animation="border"
                        variant="light"
                        className="ms-1"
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

export default EditProfile;
