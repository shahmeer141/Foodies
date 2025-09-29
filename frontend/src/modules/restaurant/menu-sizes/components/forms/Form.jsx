import { Col, Form as HtmlForm, Row } from "react-bootstrap";
import Input from "@/components/InputField/Input";
import * as Yup from "yup";
import { isFunction } from "lodash";
import { useFormik } from "formik";
import Select from "@/components/InputSelect";
import "../../styles/styles.css";
import Button from "@/components/Button/Button";
import { useEffect, useState } from "react";
import { FoodManagementAPI } from "@/axiosConfig";

export default function Form({ resource, onSave, onClose, menuData }) {
  const [ingredientsList, setIngredientsList] = useState([]);
  const [sizesList, setSizeList] = useState([]);
  const [isIngredientLoading, setIsIngredientLoading] = useState(true);
  const [isSizeLoading, setIsSizeLoading] = useState(true);

  const validationSchema = Yup.object({
    size: Yup.object().shape({
      _id: Yup.string().required("Size is required"),
    }),
    buying_cost: Yup.number()
      .typeError("Price must be a valid number")
      .required("Buying price is required").min(0,"Buying Price must be greater then 0"),
    selling_price: Yup.number()
      .typeError("Price must be a valid number")
      .required("Selling price is required").min(1,"Selling Price must be atleast 1"),
    quantity: Yup.number().required("Quantity is required").min(1,"Quantity must be atleast 1"),
  });

  const initialValues = {
    size: "",
    ingredients: [],
    buying_cost: 0,
    selling_price: 0,
    quantity: 0,
    is_active: true,
  };

  const onSubmit = async (values) => {
    const formData = new FormData();

    formData.append("size", values.size?._id);
    formData.append("menu_id", menuData?._id);
    formData.append("buying_cost", values.buying_cost);
    formData.append("selling_price", values.selling_price);
    formData.append("quantity", values.quantity);
    formData.append("is_active", values.is_active);
    values.ingredients.forEach((item) => {
      formData.append("ingredients", item._id);
    });

    if (resource) {
      // Update
      FoodManagementAPI.handelUpdateMenuSize(resource?._id, formData)
        .then((res) => {
          onSave();
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      // Add
      FoodManagementAPI.handelAddMenuSize(formData)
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

  useEffect(() => {
    if (resource) {
      formik.setValues({
        name: resource.name || "",
        selling_price: resource.selling_price || 0,
        buying_cost: resource.buying_cost || 0,
        quantity: resource.quantity || 0,
        is_active: resource.is_active || false,
      });
    }
  }, [resource]);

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

  const getAllIngredients = async () => {
    try {
      setIsIngredientLoading(true);
      const response = await FoodManagementAPI.handelGetAllIngredients();
      if (response && response.code === 200) {
        setIngredientsList(response.data.items);
        if (resource && response.data.items.length > 0) {
          const selectedIngredientIds = resource.ingredients.map(
            (ing) => ing._id
          );

          const selectedIngredients = response.data.items.filter((item) =>
            selectedIngredientIds.includes(item._id)
          );

          formik.setFieldValue("ingredients", selectedIngredients);
        }
        setIsIngredientLoading(false);
      }
    } catch (error) {
      console.log(error);
      setIsIngredientLoading(false);
    }
  };

  useEffect(() => {
    getAllSizes();
    getAllIngredients();
  }, []);

  return (
    <HtmlForm onSubmit={formik.handleSubmit}>
      <Row>
        <Col md={6} xs={12} className="mt-3">
          <Select
            label="Size"
            required
            isLoading={isSizeLoading}
            name="size"
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option._id}
            options={sizesList}
            placeholder="Size"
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

        <Col md={6} xs={12} className="mt-3">
          <Select
            label="Ingredients"
            required={false}
            isMulti
            isLoading={isIngredientLoading}
            name="ingredients"
            getOptionLabel={(option) => option.name}
            getOptionValue={(option) => option._id}
            options={ingredientsList}
            placeholder="Ingredients"
            onChange={(e) => {
              formik.setFieldValue("ingredients", e);
            }}
            value={formik.values.ingredients}
          />
        </Col>
        <Col md={6} xs={12} className="mt-3">
          <Input
            type="number"
            required
            label="Purchase Price"
            placeholder="Enter buying cost"
            onChange={formik.handleChange}
            name="buying_cost"
            value={formik.values.buying_cost}
            error={
              formik.touched.buying_cost &&
              formik.errors.buying_cost &&
              formik.errors.buying_cost
            }
          />
        </Col>
        <Col md={6} xs={12} className="mt-3">
          <Input
            type="number"
            required
            label="Selling Price"
            placeholder="Enter selling price"
            onChange={formik.handleChange}
            name="selling_price"
            value={formik.values.selling_price}
            error={
              formik.touched.selling_price &&
              formik.errors.selling_price &&
              formik.errors.selling_price
            }
          />
        </Col>
        <Col md={6} xs={12} className="mt-3">
          <Input
            type="number"
            required
            label="Quantity"
            placeholder="Quantity"
            onChange={formik.handleChange}
            name="quantity"
            value={formik.values.quantity}
            error={
              formik.touched.quantity &&
              formik.errors.quantity &&
              formik.errors.quantity
            }
          />
        </Col>
        <Col xs={12} className="mt-3">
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
    </HtmlForm>
  );
}
