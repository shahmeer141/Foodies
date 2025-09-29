"use client";
import "../styles/style.css";
import React, { useContext, useEffect, useState } from "react";
import { Col, Form, Row, Spinner } from "react-bootstrap";
import InsetButton from "@/components/Button/InsetButton";
import { useFormik } from "formik";
import * as yup from "yup";
import Input from "@/components/InputField/Input";
import UserContext from "@/contexts/UserContext";
import "../styles/style.css";
import { AdminAPI } from "@/axiosConfig";
import FileInput from "@/components/ImageUploader";
import { NoImage } from "@/assets/images";

function UpdateProfile() {
  const { userData, setUserFlag } = useContext(UserContext);
  const [isLoading, SetIsLoading] = useState(false)


  const initialValues = {
    name: "",
    email: "",
    profileImage: "",
    contact_number: "",


  };
  const validationSchema = yup.object().shape({
    name: yup.string().required("Name is Required"),
    email: yup
      .string()
      .email("invalid Email")
      .required("Email is Required"),

    contact_number: yup.string().required("Contact is Required"),

  });



  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      SetIsLoading(true);
      try {
        const response = await AdminAPI.handleAdminProfileUpdate(values)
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

  useEffect(() => {
    if (userData) {
      formik.setFieldValue("name", userData.name);
      formik.setFieldValue("email", userData.email);
      formik.setFieldValue("contact_number", userData.contact_number);

    }
  }, [userData]);

  const updateImage = async (e) => {
    if (e) {
      let data = {
        profile_image: e,
      };
      try {
        const response = await AdminAPI.handleAdminProfileUpdate(data)
        if (response && response.code === 200) {
          setUserFlag((pre) => !pre);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };



  return (
    <>
      <div className="admin-form">
        <Row className="mx-0 login-form-container px-2">
          <Col className=" content d-flex flex-column align-item-center login-form">
            <Col className="content d-flex flex-column">
              <p className="login-title ">Update Profile</p>
              <div className="position-relative adminside">
                  <FileInput
                    isRoundPreview={true}
                    src={
                      userData?.avatar
                        ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${userData?.avatar}`
                        : NoImage
                    }
                    onFileReady={(e) => updateImage(e)}
                  />
                </div>
            </Col>
            <Form onSubmit={formik.handleSubmit}>
              <Col  className=" content d-flex flex-column w-100 " >
                <Input
                  label="Name"
                  type="text"
                  name="name"
                  required={true}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  placeholder="Enter Name"
                  error={
                    formik.touched.name &&
                    formik.errors.name &&
                    formik.errors.name
                  }
                />
              </Col>
              <Col  className=" content d-flex flex-column w-100">
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  required={true}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.email}
                  placeholder={"Enter Email"}
                  error={
                    formik.touched.email &&
                    formik.errors.email &&
                    formik.errors.email
                  }
                />
              </Col>

              <Col  className=" content d-flex flex-column w-100">
                <Input
                  label="Contact Number"
                  type="tel"
                  name="contact_number"
                  required={true}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.contact_number}
                  placeholder="Enter Number"
                  error={
                    formik.touched.contact_number &&
                    formik.errors.contact_number &&
                    formik.errors.contact_number
                  }
                />
              </Col>

              <Col className=" content d-flex flex-column  ">
                <InsetButton
                  type="submit"
                  className=" inside-button font-montserrat p-3  mt-2"
                  disabled={isLoading}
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

            </Form>
          </Col>
        </Row>

      </div>
    </>
  );
}
export default UpdateProfile;
