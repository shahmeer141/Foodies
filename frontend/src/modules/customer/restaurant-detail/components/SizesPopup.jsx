import { NoImage } from "@/assets/images";
import Select from "@/components/InputSelect/index";
import { Format, generateUID } from "@/helpers";
import useCartHook from "@/hooks/useCartHook";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button, ButtonGroup, Col, Row } from "react-bootstrap";
import { Dash, Plus } from "react-bootstrap-icons";
import { isEqual } from "lodash";
import { FoodManagementAPI } from "@/axiosConfig";


const SizesPopup = ({ data, onClose,restaurantData}) => {
  const { items, addProduct, addSameProduct } = useCartHook();

  const [isSizeLoading, setIsSizeLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [ingredientData, setIngredientData] = useState([]);
  const [netTotal, setNetTotal] = useState(0);
  const [menuSizesData, setMenuSizesData] = useState([]);

  const handelGetAllMenuSizes = async () => {
      try {
        setIsSizeLoading(true)
        const res = await FoodManagementAPI.handelGetAllMenuSizes(data._id)
         setMenuSizesData(res?.data?.items || []);
      } catch (error) {
        console.error("Failed to fetch menus:", error);
        setMenuSizesData([]);
      } finally {
        setIsSizeLoading(false);
      }
    }

  useEffect(() => {
    
    if (menuSizesData?.length > 0 && !selectedSize) {
      setSelectedSize(menuSizesData[0]);
    }
  }, [menuSizesData]);

  useEffect(()=>{
  handelGetAllMenuSizes()
  },[])

  useEffect(() => {
    if (selectedSize) {
      setNetTotal(Number(selectedSize?.selling_price || 0));
      const ingredients = selectedSize?.ingredients || [];
      const initialData = ingredients.map((ingredient) => ({
        _id: ingredient._id,
        name: ingredient.name,
        price: ingredient.price,
        quantity: 0,
      }));
      setIngredientData(initialData);
    }
  }, [selectedSize]);


  const mapIngredients = (ingredients) => {
    return ingredients.map((ing) => ({
      _id: ing._id,
      name: ing.name,
      price: ing.price,
      quantity: ing.quantity,
    }));
  };

  const addToCart = () => {
    const selectedProduct = {
      menuSizeId: selectedSize._id,
      menuId: data._id,
      name: selectedSize.size?.name,
      menuName: data?.name,
      unitPrice: Number(netTotal),
      totalPrice: Number(netTotal),
      ingredients: mapIngredients(ingredientData),
      restaurant_id: restaurantData?._id,
      qty: 1,
    };

    const existingItemIndex = items.findIndex(
      (item) =>
        item.menuSizeId === selectedSize._id &&
        item.menuId === data._id &&
        item.name === selectedSize.size?.name &&
        item.menuName === data?.name &&
        item.unitPrice === Number(netTotal) &&
        item.restaurant_id === restaurantData?._id &&
        isEqual(item.ingredients, mapIngredients(ingredientData))
    );

    if (existingItemIndex !== -1) {
      addSameProduct(selectedProduct, existingItemIndex);
    } else {
      addProduct(selectedProduct);
    }
    onClose();
  };

 
  const handleSizeChange = (selected) => {
    const found = menuSizesData.find((s) => s._id === selected._id); 
    setSelectedSize(found);
  };

  const handleIncrement = (ingredientId, amount) => {
    const ingredient = ingredientData.find((i) => i._id === ingredientId);
    if (ingredient) {
      const newQuantity = ingredient.quantity + 1;
      setIngredientData((prevData) =>
        prevData.map((i) =>
          i._id === ingredientId ? { ...i, quantity: newQuantity } : i
        )
      );
      setNetTotal((prevNetTotal) => prevNetTotal + parseFloat(amount));
    }
  };

  const handleDecrement = (ingredientId, amount) => {
    setIngredientData((prevData) =>
      prevData.map((i) =>
        i._id === ingredientId
          ? { ...i, quantity: Math.max(0, i.quantity - 1) }
          : i
      )
    );
    if (
      ingredientData.find((i) => i._id === ingredientId)?.quantity > 0
    ) {
      setNetTotal((prevNetTotal) => prevNetTotal - parseFloat(amount));
    }
  };

  return (
    <Row>
      <Col lg={9} xs={12} className="d-flex flex-column">
        <div className="d-lg-none d-block mb-4">
          <Select
            label="Select Size"
            placeholder="Choose Size"
            isLoading={isSizeLoading}
            getOptionLabel={(option) => option?.size?.name}
            getOptionValue={(option) => option?._id}
            options={menuSizesData}
            onChange={handleSizeChange}
            value={menuSizesData?.find((s) => s._id === selectedSize?._id)}
          />
        </div>
        <Row>
          <Col lg={4} xs={12} className="d-flex justify-content-center">
            <Image
              src={
                data?.image
                  ? `${process.env.NEXT_PUBLIC_FILES_BASE_URL}${data.image}`
                  : NoImage
              }
              alt="food-image"
              width={300}
              height={300}
              className="menu-card-image"
            />
          </Col>
          <Col lg={8} className="d-flex flex-column">
            <p className="font-montserrat fw-bold mb-0 fs-5 text-primary">
              {data?.name}
            </p>
            <p className="font-montserrat fw-bold ms-3 mt-1 mb-0 food-card-title">
              Size:{" "}
              <span className="fw-semibold text-black-50">
                {selectedSize?.size?.name}
              </span>
            </p>
            <p className="font-montserrat mt-1 fw-bold ms-3 mb-0 food-card-title">
              Price:{" "}
              {selectedSize?.selling_price}
            </p>
            <p className="font-montserrat mt-1 fw-bold ms-md-3 mb-0 food-card-title">
              Extra Ingredients:
            </p>
            {ingredientData.length > 0 ? (
              ingredientData.map((ingredient) => (
                <div
                  key={ingredient._id}
                  className="px-3 d-flex mt-1 ingredient-control-container w-lg-75 w-100 d-flex justify-content-between"
                >
                  <p className="font-montserrat fw-bold ms-md-3 mt-1 mb-0 food-card-title text-primary">
                    {ingredient?.name}
                  </p>
                  <p className="font-montserrat fw-bold mb-0 food-card-title text-black-50">
                    {ingredient?.price}
                  </p>
                  <ButtonGroup size="sm">
                    <Button
                      variant="primary"
                      onClick={() =>
                        handleDecrement(ingredient._id, ingredient.price)
                      }
                    >
                      <Dash />
                    </Button>
                    <Button variant="light" className="border" disabled>
                      {ingredient.quantity}
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() =>
                        handleIncrement(ingredient._id, ingredient.price)
                      }
                    >
                      <Plus />
                    </Button>
                  </ButtonGroup>
                </div>
              ))
            ) : (
              <span className="not-found mt-2 ms-5">
                No ingredients mentioned!
              </span>
            )}
          </Col>
        </Row>
      </Col>
      <Col
        lg={3}
        xs={12}
        className="d-flex flex-column mt-lg-0 mt-3 justify-content-between"
      >
        <div className="d-lg-block d-none">
          <Select
            label="Select Size"
            placeholder="Choose Size"
            isLoading={isSizeLoading}
            getOptionLabel={(option) => option?.size?.name}
            getOptionValue={(option) => option?._id}
            options={menuSizesData}
            onChange={handleSizeChange}
            value={menuSizesData?.find((s) => s._id === selectedSize?._id)}
          />
        </div>
        <div className="d-flex flex-column mt-sm-0 mt-2">
          <p className="font-montserrat fw-semibold mb-1 food-card-title">
            Net Total: {netTotal}
          </p>
          <Button variant="primary" onClick={addToCart}>
            Add to Cart
          </Button>
        </div>
      </Col>
    </Row>
  );
};

export default SizesPopup;
