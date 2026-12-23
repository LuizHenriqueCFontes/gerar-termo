import axios from "axios";

export const ibgeApi = axios.create({
    baseURL: import.meta.env.VITE_IBGE_API_URL
});