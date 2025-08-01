import axios from "axios";
import { apiURL } from "../constants";
const httpAxios = axios.create({
  baseURL: `${apiURL}/`,
  // timeout: 1000,
  // headers: {'X-Custom-Headers':'foobar'}
});
httpAxios.interceptors.request.use(
  function (data) {
    return data;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default httpAxios;
