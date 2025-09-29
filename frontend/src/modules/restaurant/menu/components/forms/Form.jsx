import { Col, Form as HtmlForm, Row } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import * as Yup from "yup";
import { isFunction } from "lodash";
import { useFormik } from "formik";
import Select from "@/components/InputSelect";
import "../../styles/styles.css";
import Button from "@/components/Button/Button";
import FileInput from "@/components/ImageUploader";
import { useEffect, useState } from "react";
import { FoodManagementAPI } from "@/axiosConfig";

export default function Form({ resource, onSave, onClose }) {
  const [categoryList, setCategoryList] = useState([]);
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);

  const [image, setImage] = useState(null);
  const [imageToShow, setImageToShow] = useState(null);

  const validationSchema = Yup.object({
    name: Yup.string().required("Menu name is required"),
    category: Yup.object().shape({
      _id: Yup.string().required("Category is required"),
    }),
    item_code: Yup.string().required("Code is required").max(20, "Item code cannot exceed 20 characters"),
  });

  const initialValues = {
    name: "",
    category: "",
    item_code: "",
    is_active: false,
  };

  const onSubmit = async (values) => {
    // Update
    if (resource) {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("item_code", values.item_code);
      formData.append("category", values.category._id);
      formData.append("is_active", values.is_active);
      formData.append("image", image);
      FoodManagementAPI.handelUpdateMenu(resource?._id, formData)
        .then((res) => {
          onSave();
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      // Add
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("item_code", values.item_code);
      formData.append("category", values.category._id);
      formData.append("is_active", values.is_active);
      formData.append("image", image);
      FoodManagementAPI.handelAddMenu(formData)
        .then((res) => {
          onSave();
        })
        .catch((err) => {
          console.log(err);
        });
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  const getAllMenuCategories = async () => {
    try {
      setIsCategoryLoading(true);
      const response = await FoodManagementAPI.handelGetAllMenuCategories();
      if (response && response.code === 200) {
        setCategoryList(response.data.items);
        if (resource && response.data.items.length > 0) {
          const category = response.data.items.find(
            (item) => item._id === resource.category?._id
          );
          if (category) {
            formik.setFieldValue("category", category);
          }
        }
        setIsCategoryLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsCategoryLoading(false);
    }
  };

  useEffect(() => {
    if (resource) {
      formik.setValues({
        name: resource.name || "",
        item_code: resource.item_code || "",
        is_active: resource.is_active || false,
      });
      if (resource.image) {
        setImage(resource.image);
      }
    }
  }, [resource]);

  useEffect(() => {
    getAllMenuCategories();
  }, []);

  return (
    <HtmlForm onSubmit={formik.handleSubmit}>
      <Row>
        <Col md={4}>
          <FileInput
            isSquarePreview
            src={
              imageToShow
                ? imageToShow
                : resource?.image
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${resource.image}`
                  : null
            }
            onFileReady={(e) => {
              setImage(e);
              const reader = new FileReader();
              reader.onloadend = () => {
                setImageToShow(reader.result);
              };
              if (e) {
                reader.readAsDataURL(e);
              }
            }}
          />
        </Col>

        <Col md={8}>
          <Row>
            <Col md={6} xs={12} className="mt-3">
              <Input
                type="text"
                required
                label="Menu Name"
                placeholder="Menu Name"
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

            <Col md={6} xs={12} className="mt-3">
              <Select
                required
                label="Category"
                placeholder="Category"
                isLoading={isCategoryLoading}
                name="category"
                getOptionLabel={(option) => option.name}
                getOptionValue={(option) => option._id}
                options={categoryList}
                onChange={(e) => {
                  formik.setFieldValue("category", e);
                }}
                value={formik.values.category}
              />
              <p
                style={{
                  color: "#da1010",
                  fontSize: "12px",
                  marginTop: "0.25rem",
                  fontWeight: "600",
                  fontFamily: "'Montserrat', sans-serif",
                }}
              >
                {formik.touched.category && formik.errors.category?.id
                  ? formik.errors.category?.id
                  : null}
              </p>
            </Col>

            <Col md={6} xs={12} className="mt-3">
              <Input
                type="text"
                required
                label="Code"
                placeholder="Code"
                onChange={formik.handleChange}
                name="item_code"
                value={formik.values.item_code}
                error={
                  formik.touched.item_code &&
                  formik.errors.item_code &&
                  formik.errors.item_code
                }
              />
            </Col>

            <Col md={8} xs={12} className="mt-3">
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
                style={{ width: "100px !important" }}
              />
              <Button
                variant="outline-primary"
                className="ms-2"
                onClick={() => isFunction(onClose) && onClose()}
                text="Close"
              />
            </Col>
          </Row>
        </Col>
      </Row>
    </HtmlForm>
  );
}
