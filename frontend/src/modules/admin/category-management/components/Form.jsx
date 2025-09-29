"use client";

import Input from "@/components/AdminInputField/Input";
import React, { useState, useEffect } from "react";
import { Col, Row, Form as HtmlForm, } from "react-bootstrap";
import * as Yup from "yup";
import { isFunction } from "lodash";
import { useFormik } from "formik";
import Button from "@/components/Button/Button";
import { AdminAPI } from "@/axiosConfig";


function Form({ resource, onSubmit, onClose }) {

  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required."),
  });

  const initialValues = {
    name: "",
    is_active: false,
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    // Update
    if (resource) {
      try {
         await AdminAPI.handleCategoryUpdate(resource?._id, values);
        if (isFunction(onSubmit)) onSubmit();
      } catch (err) {
        console.log("Update Error:", err);
      } finally {
        setLoading(false);
      }
    } else {
      // Add
      try {
        await AdminAPI.handleCatgoryCreation(values);
        if (isFunction(onSubmit)) onSubmit();
      } catch (err) {
        console.log("Update Error:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    if (resource) {
      formik.setValues({
        name: resource.name || "",
        is_active: resource.is_active || false,
      });
    }
  }, [resource]);


  return (
    <>
      <form onSubmit={formik.handleSubmit}>

        <Row>
          <Col lg={6} md={12} sm={12} xs={12}>
            <Input
              required
              label="Name"
              placeholder="Enter category name"
              onChange={formik.handleChange}
              name="name"
              value={formik.values.name}
              error={
                formik.touched.name &&
                formik.errors.name &&
                formik.errors.name
              }
            />
          </Col>
        </Row>

        <Row>
          <Col lg={6} md={12} sm={12} xs={12} >

            <HtmlForm.Check
              type="checkbox"
              id="default-checkbox"
              label="Active"
              checked={formik.values.is_active}
              onChange={(e) => formik.setFieldValue("is_active", e.target.checked)}
            />

          </Col>
        </Row>

        <Row>
          <Col md={12} className="mt-2 d-flex justify-content-end">
            <Button
              variant="primary"
              type="submit"
              isLoading={formik.isSubmitting}
              text="Save"
            />
            <Button
              variant="outline-primary"
              className="ms-2"
              onClick={() => isFunction(onClose) && onClose()}
              text="Cancel"
            />
          </Col>
        </Row>

      </form>
    </>
  );
}

export default Form;
