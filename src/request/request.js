import axios from "axios";

const request = axios.create({
  baseURL: "https://682f3df9f504aa3c70f345db.mockapi.io",
});

export { request };
