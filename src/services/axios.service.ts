import axios from "axios";

const baseURL = import.meta.env.VITE_BASE_URL;

export const axiosInstance = axios.create({
    baseURL: baseURL,
    headers: {
        "ngrok-skip-browser-warning": true
    }
});