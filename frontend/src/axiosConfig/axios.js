/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import { toast } from "react-hot-toast";

let instance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_SERVER_URL}/api/`,
headers: {
    "Content-Type": "application/json",
    "cache-control": "no-cache",
    "content-type": "multipart/form-data",
  },
});
function token() {
  if (window.localStorage.getItem("user-session")) {
    let data = window.localStorage.getItem("user-session");
    let parseData = JSON.parse(data);
    return parseData.accessToken;
  }
  return null;
}
instance.interceptors.request.use((config) => {
  const _token = token();
  if (_token) {
    config.headers.Authorization = `Bearer ${_token}`;
  }
  return config;
});
instance.interceptors.response.use(
  (response) => {
    const { data } = response;

    if (data.notify) toast.success(data?.message ?? "success");
    return response;
  },
  (error) => {
    const { response } = error;

    if (response.status === 401) {
      toast.error(`(401) ${response?.data?.message}`);
    }
    if (response.data.notify) {
      toast.error(response?.data?.message);
    }

    if (response.status === 401) {
      const user = window.localStorage.getItem("user");
      if (user) {
        window.localStorage.removeItem("accessToken");
        window.localStorage.removeItem("user");
        setTimeout(() => {
          window.location.replace(`${window.location.origin}/`);
        }, 1500);
      }
    }
    return error;
  }
);
export default instance;
