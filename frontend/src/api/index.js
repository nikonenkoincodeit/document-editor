import axios from "axios";
import { BASE_URL } from "../constants";

axios.defaults.baseURL = BASE_URL;

export const getListOfFiles = () => {
  return axios.get("files").then((r) => r.data);
};

export const getFileData = (pdf_name = "") => {
  return axios
    .get("request", {
      params: {
        pdf_name,
      },
    })
    .then((r) => r.data);
};

export const updateFileData = (pdf_name = "", data) => {
  return axios
    .post("upload-json", {
      params: {
        pdf_name,
      },
      data,
    })
    .then((r) => r.data);
};
