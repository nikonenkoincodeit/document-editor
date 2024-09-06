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

export const updateFileData = (file_name = "", data) => {
  console.log("file_name ", file_name);
  return axios
    .post("upload-json", {
      params: {
        file_name: file_name.split(".")[0],
      },
      data,
    })
    .then((r) => r.data);
};
