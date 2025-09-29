import { Col, Form as HtmlForm, Row } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import * as Yup from "yup";
import { isFunction } from "lodash";
import { useFormik } from "formik";
import Button from "@/components/Button/Button";
import Select from "@/components/InputSelect";
import { useEffect, useState } from "react";
import { FoodManagementAPI } from "@/axiosConfig";



export default function Form({ resource, onSave, onClose }) {


  const [categoryList, setCategoryList] = useState([]);
  const [sizesList, setSizeList] = useState([]);
  const [isCategoryLoading, setIsCategoryLoading] = useState(true);
  const [isSizeLoading, setIsSizeLoading] = useState(true);
  


  const validationSchema = Yup.object({
    name: Yup.string().required("Ingredient name is required."),
    price: Yup.number()
      .typeError("Price must be a valid number.")
      .required("Price is required.").min(1),
    category: Yup.object().shape({
      _id: Yup.string().required("Category is required."),
    }),
    size: Yup.object().shape({
      _id: Yup.string().required("Size is required."),
    }),
  });

  const initialValues = {
    name: "",
    price: 0,
    category: "",
    size: "",
    is_active: true,
  };

  const onSubmit = async (values) => {
    // Update
    if (resource) {
      values.size = values.size?._id;
      values.category = values.category?._id;
      FoodManagementAPI.handelUpdateIngredient(resource?._id, values)
        .then((res) => {
          onSave();
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      // Add
      values.size = values.size?._id;
      values.category = values.category?._id;
      FoodManagementAPI.handelAddIngredient(values)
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

  const getAllSizes = async () => {
    try {
      setIsSizeLoading(true);
      const response = await FoodManagementAPI.handelGetAllSizes();
      if (response && response.code === 200) {
        setSizeList(response.data.items);
        if (resource && response.data.items.length > 0) {
          const size = response.data.items.find(
            (item) => item._id === resource.size?._id
          );
          if (size) {
            formik.setFieldValue("size", size);
          }
        }
        setIsSizeLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsSizeLoading(false);
    }
  };

  const getAllIngredientCategories = async () => {
    try {
      setIsCategoryLoading(true);
      const response =
        await FoodManagementAPI.handelGetAllIngredientCategories();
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
        price: resource.price || 0,
        is_active: resource.is_active || false,
      });
    }
  }, [resource]);

  useEffect(() => {
    getAllSizes();
    getAllIngredientCategories();
  }, []);

  return (
    <form onSubmit={formik.handleSubmit}>
      <Row>
        <Col md={6} xs={12} className="mt-3">
          <Input
            type="text"
            required
            label="Ingredient Name"
            placeholder="Enter Ingredient Name"
            onChange={formik.handleChange}
            name="name"
            value={formik.values.name}
            error={
              formik.touched.name && formik.errors.name && formik.errors.name
            }
          />
        </Col>
        <Col md={6} xs={12} className="mt-3">
          <Input
            type="number"
            required
            label="Price"
            placeholder="Enter price"
            onChange={formik.handleChange}
            name="price"
            value={formik.values.price}
            error={
              formik.touched.price && formik.errors.price && formik.errors.price
            }
          />
        </Col>
        <Col md={6} xs={12} className="mt-3">
          <Select
            label="Category"
            required
            isLoading={isCategoryLoading}
            name="category"
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option._id}
            options={categoryList}
            placeholder="Select Category"
            onChange={(e) => {
              formik.setFieldValue("category", e);
            }}
            value={formik.values.category}
            error={
              formik.touched.category && formik.errors.category?._id
                ? formik.errors.category?._id
                : null
            }
          />
        </Col>
        <Col md={6} xs={12} className="mt-3">
          <Select
            required
            label="Select Size"
            isLoading={isSizeLoading}
            name="size"
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option._id}
            options={sizesList}
            placeholder="Select Size"
            onChange={(e) => {
              formik.setFieldValue("size", e);
            }}
            value={formik.values.size}
            error={
              formik.touched.size && formik.errors.size?._id
                ? formik.errors.size?._id
                : null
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
            text="Cancle"
          />
        </Col>
      </Row>
    </form>
  );
}
