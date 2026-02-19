import axios from "axios";
import { toast } from "sonner";
import { useAuthStore } from "../lib/hooks/usersStore";

export const BASEURL = import.meta.env.VITE_BASE_URL;
export const APP_ID = import.meta.env.VITE_APP_ID;

const headers = {
    Accept: "application/json",
    'Content-Type': 'application/json',
    'X-App-Id': APP_ID,

};

const axiosAuth = axios.create({
    baseURL: BASEURL,
    headers: headers,
});

// REQUEST INTERCEPTOR
axiosAuth.interceptors.request.use(
    (config) => {
        // Get token from auth store
        const token = useAuthStore.getState()?.token?.token;
        console.log('tokens', token)
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        config.headers['X-App-Id'] = APP_ID;

        // Log the request for debugging
        // console.log('Request:', {
        //     url: config.url,
        //     method: config.method,
        //     data: config.data,
        //     headers: config.headers
        // });

        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
axiosAuth.interceptors.response.use(
    (response) => response,
    async (error) => {
        const status = error?.response?.status;

        // Log error for debugging
        // console.error('Response Error:', {
        //     status: error?.response?.status,
        //     data: error?.response?.data,
        //     config: error?.config
        // });

        if (status === 401) {
            const { logout } = useAuthStore.getState();
            toast.error("Session expired. Please log in again.");
            logout();
        }

        return Promise.reject(error);
    }
);

export default axiosAuth;
export { axiosAuth };