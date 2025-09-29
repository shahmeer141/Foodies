import axios from "axios";
import axiosInstance from "../axios";

class Routes {
  async createPaymentIntent(data) {
    try {
      const response = await axiosInstance.post(`/payment/create-intent`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.log(error);
        throw error;
      }
    }
  }

  async createOrder(data) {
    try {
      const response = await axiosInstance.post(`/payment/create-order`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.log(error);
        throw error;
      }
    }
  }

  async getOrderHistory(date = "") {
    try {
      const response = await axiosInstance.get(`/payment/order-history?date=${date}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.log(error);
        throw error;
      }
    }
  }

  // update order status
  async updateOrderStatus(data) {
    try {
      const response = await axiosInstance.put(`/payment/update-order-status`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.log(error);
        throw error;
      }
    }
  }

  // pay for approved order
    async payApprovedOrder(data) {
    try {
      const response = await axiosInstance.post(`/payment/update-approved-order`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.log(error);
        throw error;
      }
    }
  }

  // get payment logs
  async getPaymentLogs() {
    try {
      const response = await axiosInstance.get(`/payment/payment-logs`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.log(error);
        throw error;
      }
    }
  }
}
export default new Routes();
