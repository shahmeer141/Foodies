import axiosInstance from "../axios"
import axios from "axios"

class Routes {
  //get all customers
  async handleAllCustomers({ page }) {
    try {
      const response = await axiosInstance.get(`/admin/customer?page=${page}`)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching customers:", error);
        throw error;
      }
    }
  }

  //get all restaurants
  async handleAllRestaurants({ page }) {
    try {
      const response = await axiosInstance.get(`/admin/restaurant?page=${page}`)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching restaurants:", error);
        throw error;
      }
    }
  }

  //get all orders
  async handleOrders({ page }) {
    try {
      const response = await axiosInstance.get(`/admin/orders?page=${page}`)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching orders:", error);
        throw error;
      }
    }
  }

  //get all payment 
  async handlePayments({ page }) {
    try {
      const response = await axiosInstance.get(`/admin/payment?page=${page}`)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching payments:", error);
        throw error;
      }
    }
  }


  //active status  
  async handleRestaurantStatus(id,payload) {
    const response = await axiosInstance.put(`/admin/restaurant/${id}`,payload)
    return response.data;
  } catch(error) {
    if (axios.isAxiosError(error)) {
      return error.response?.data;
    } else {
      console.error("Error fetching custoemr id", error);
      throw error;
    }
  }


  async handleUnusedCategories({ page }) {
    try {
      const response = await axiosInstance.get(`/admin/category/unused?page=${page}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching custoemr id", error);
        throw error;
      }
    }
  }

  async handleDeleteUser(id) {
    try {
      const response = await axiosInstance.delete(`/admin/user/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching custoemr id", error);
        throw error;
      }
    }
  };

  //---------------------------------Category api-------------------
  // Category creation
  async handleCatgoryCreation(data) {
    try {
      const response = await axiosInstance.post(`/admin/category`,data)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching custoemr id", error);
        throw error;
      }
    }
  }

  // Category Update 
  async handleCategoryUpdate(category_id,values) {
    try {
      const response = await axiosInstance.patch(`/admin/category/update/${category_id}`,values)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching custoemr id", error);
        throw error;
      }
    }
  }
  async handleCategoryRemove(category_id) {
     try {
      const response = await axiosInstance.delete(`/admin/category/${category_id}`)
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error fetching custoemr id", error);
        throw error;
      }
    }
  }

  //-------------admin profile update -----------

  async handleAdminProfileUpdate(values){
    try {
      const response = await axiosInstance.post(`/admin/update-profile`,values)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error in updatin profile", error);
        throw error;
      }
    }
  }

  async handleChangePasswordAdmin(data){
    try {
      const response = await axiosInstance.post(`/admin/change-password`,data)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error in updatin profile", error);
        throw error;
      }
    }
  }
  //-----------all user from database ---------------

  async handleAllUser (){
    try {
      const response = await axiosInstance.get(`/admin/dashboard`)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("Error in updatin profile", error);
        throw error;
      }
    }
  }
}

export default new Routes()