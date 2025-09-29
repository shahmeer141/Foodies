import axios from "../axios";

class Routes {
  // ------------- Sizes API Handlers ---------------

  // Get Sizes - api handler
  async handelGetSizes({ page }) {
    const response = await axios.get(`/food-management/size/list?page=${page}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Get All Sizes - api handler
  async handelGetAllSizes() {
    const response = await axios.get(`/food-management/size/all`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Add Size - api handler
  async handelAddSize(data) {
    const response = await axios.post(`/food-management/size/add`, data);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Update Size - api handler
  async handelUpdateSize(size_id, data) {
    const response = await axios.patch(
      `/food-management/size/update?size_id=${size_id}`,
      data
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Remove Size - api handler
  async handelRemoveSize(size_id) {
    const response = await axios.delete(
      `/food-management/size/remove?size_id=${size_id}`
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }


  // ------------- Ingredient Category API Handlers ---------------

    async handelGetIngredientCategories({ page }) {
    const response = await axios.get(`/food-management/ingredient-category/list?page=${page}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Get All Ingredient Categories - api handler
  async handelGetAllIngredientCategories() {
    const response = await axios.get(`/food-management/ingredient-category/all`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Add Category - api handler
  async handelAddCategory(data) {
    const response = await axios.post(`/food-management/ingredient-category/add`, data);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Update Size - api handler
  async handelUpdateCategory(category_id, data) {
    const response = await axios.patch(
      `/food-management/ingredient-category/update?category_id=${category_id}`,
      data
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Remove Size - api handler
  async handelRemoveCategory(category_id) {
    const response = await axios.delete(
      `/food-management/ingredient-category/remove?category_id=${category_id}`
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }





  // ------------- Ingredient API Handlers ---------------
  async handelGetIngredients({ page }) {
    const response = await axios.get(`/food-management/ingredient/list?page=${page}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Get All Ingredients - api handler
  async handelGetAllIngredients() {
    const response = await axios.get(`/food-management/ingredient/all`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Add Ingredient - api handler
  async handelAddIngredient(data) {
    const response = await axios.post(`/food-management/ingredient/add`, data);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Update Ingredient - api handler
  async handelUpdateIngredient(ingredient_id, data) {
    const response = await axios.patch(
      `/food-management/ingredient/update?ingredient_id=${ingredient_id}`,
      data
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Remove Ingredient - api handler
  async handelRemoveIngredient(ingredient_id) {
    const response = await axios.delete(
      `/food-management/ingredient/remove?ingredient_id=${ingredient_id}`
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }




  // ------------- Menu API Handlers ---------------
  async handelGetMenus({ page }) {
    const response = await axios.get(`/food-management/menu/list?page=${page}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Get All Menus - api handler
  async handelGetAllMenus() {
    const response = await axios.get(`/food-management/menu/all`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }

  // Get Menu Detail - api handler
  async handelGetMenuDetail(menu_id) {
    const response = await axios.get(`/food-management/menu/detail?menu_id=${menu_id}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Add Menu - api handler
  async handelAddMenu(data) {
    const response = await axios.post(`/food-management/menu/add`, data);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Update Menu - api handler
  async handelUpdateMenu(menu_id, data) {
    const response = await axios.patch(
      `/food-management/menu/update?menu_id=${menu_id}`,
      data
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Remove Menu - api handler
  async handelRemoveMenu(menu_id) {
    const response = await axios.delete(
      `/food-management/menu/remove?menu_id=${menu_id}`
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }


  // ------------- Menu Sizes API Handlers ---------------
  async handelGetMenuSizes({ page ,menu_id}) {
    const response = await axios.get(`/food-management/menu-size/list?page=${page}&menu_id=${menu_id}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Get All Menu Sizes - api handler
  async handelGetAllMenuSizes(menu_id) {
    const response = await axios.get(`/food-management/menu-size/all?menu_id=${menu_id}`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Add Menu Size - api handler
  async handelAddMenuSize(data) {
    const response = await axios.post(`/food-management/menu-size/add`, data);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Update Menu Size - api handler
  async handelUpdateMenuSize(menu_size_id, data) {
    const response = await axios.patch(
      `/food-management/menu-size/update?menu_size_id=${menu_size_id}`,
      data
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
  // Remove Menu Size - api handler
  async handelRemoveMenuSize(menu_size_id) {
    const response = await axios.delete(
      `/food-management/menu-size/remove?menu_size_id=${menu_size_id}`
    );
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }



  // -------------- Admin Side ( Menu Category ) API Handlers ---------------

  // Get All Menu Categories - api handler
  async handelGetAllMenuCategories() {
    const response = await axios.get(`/food-management/category/all`);
    // error case
    if (response && response.response?.data) return response.response.data;
    // success case
    return response.data;
  }
}

export default new Routes();
