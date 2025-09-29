import { Col, Form as HtmlForm, Row } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import Button from "@/components/Button/Button";
import * as Yup from "yup";
import { isFunction } from "lodash";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { FoodManagementAPI } from "@/axiosConfig";

export default function Form({ resource, onSave, onClose }) {
  const [loading, setLoading] = useState(false);
  const validationSchema = Yup.object({
    name: Yup.string().required("Size name is required"),
  });

  const initialValues = {
    name: "",
    is_active: false,
  };

  const onSubmit = async (values) => {
    setLoading(true);
    // Update
    if (resource) {
      FoodManagementAPI.handelUpdateSize(resource?._id, values)
        .then((res) => {
          onSave();
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    } else {
      // Add
      FoodManagementAPI.handelAddSize(values)
        .then((res) => {
          onSave();
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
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
    <form onSubmit={formik.handleSubmit}>
      <Row>
        <Col md={6} xs={12}>
          <Input
            required
            label="Size Name"
            placeholder="Enter size name"
            onChange={formik.handleChange}
            name="name"
            value={formik.values.name}
            error={
              formik.touched.name && formik.errors.name && formik.errors.name
            }
          />
        </Col>
        <Col xs={12} className="mt-1">
          <HtmlForm.Check
            type="checkbox"
            id="default-checkbox"
            label="Active"
            name="is_active"
            checked={formik.values.is_active}
            onChange={formik.handleChange}
          />
        </Col>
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
  );
}
