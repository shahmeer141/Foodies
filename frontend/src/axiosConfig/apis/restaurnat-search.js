import axios from "axios";
import axiosInstance from "../axios"

class Routes {
    async handleRestaurantSearch (query){
        try {
          const response = await axiosInstance.get(`/gen/restaurants?query=${query}`)
          return response.data
        } catch (error) {
          if(axios.isAxiosError(error)){
            return error.response?.data
          }else{
            console.log(error)
            throw error
          }
        }
    }
    async handleGetAllRestaurantById(id,queryParams){
        try {
          const response = await axiosInstance.get(`/gen/restaurants/detail/${id}`)
          return response.data
        } catch (error) {
          if(axios.isAxiosError(error)){
            return error.response?.data
          }else{
            console.log(error)
            throw error
          }
        }
    }
    async getAllMenuById(restaurant_id,category_id){
      try {
        const response = await axiosInstance.get(`/gen/restaurants/get-menu-ByCategory?restaurantId=${restaurant_id}&categoryId=${category_id}`)
        return response.data
      } catch (error) {
        if(axios.isAxiosError(error)){
          return error.response?.data
        }else{
          console.log(error)
          throw error
        }
      }
    }
}
export default new Routes()