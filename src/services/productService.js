import { http } from "../api/http";

export const getProducts = () => http.get("/products");