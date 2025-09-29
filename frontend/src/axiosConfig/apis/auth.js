import axiosInstance from "../axios";
import axios from "axios";

class Routes {
  // signup - api handler
  async handleSignUpApi(data) {
    try {
      const response = await axiosInstance.post(`/auth/sign-up`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }

  // verifyOTP - api handler
  async handleVerifyOtpApi(data) {
    try {
      const response = await axiosInstance.get(
        `/auth/verify-otp?email=${data.email}&otp=${data.otp}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }

  // forgetPassword - api handler
  async handleForgetPasswordApi(data) {
    try {
      const response = await axiosInstance.get(
        `/auth/forget-password?email=${data.email}`
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }

  // verifyForgotPasswordLink - api handler
  async handleVerifyForgotPasswordLinkApi(data) {
    try {
      const response = await axiosInstance.post(
        `/auth/verify-forgot-pwd-link`,
        data
      );
      return response.data;
    } catch (error) {

      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }

  // login - api handler
  async handleLoginApi(data) {
    try {
      const response = await axiosInstance.post(`/auth/login`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }

  // me api
  async handlegetProfileDetailsApi(data) {
    try {
      const response = await axiosInstance.get(`/auth/me`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }

  // update profile details - api handler
  async handleUpdateProfileApi(data) {
    try {
      const response = await axiosInstance.post(
        `/auth/update-profile-details`,
        data
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response?.data;
      } else {
        console.error("An error occurred:", error);
        throw error;
      }
    }
  }
  async handleAdminLogin(data) {
    try {
      const response = await axiosInstance.post(`/auth/admin-login`, data)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        return error.response.data
      } else {
        console.log("An error occured in Admin Login", error)
        throw error
      }
    }
  }
}

export default new Routes();
