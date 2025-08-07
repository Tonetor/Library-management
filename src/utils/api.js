import axios from "axios";

const API_BASE_URL = "https://back-end-for-assessment.vercel.app";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Check for 401 Unauthorized
        if (error.response.status === 401) {
            const refreshToken = localStorage.getItem("refresh_token");
            if (refreshToken) {
                try {
                    const response = await axios.post(`${API_BASE_URL}/refresh-token`, {
                        token: refreshToken,
                    });

                    // Update tokens in local storage
                    localStorage.setItem("token", response.data.access_token);
                    localStorage.setItem("refresh_token", response.data.refresh_token);

                    // Update the original request with the new token
                    originalRequest.headers.Authorization = `Bearer ${response.data.access_token}`;
                    return api(originalRequest); // Retry the original request
                } catch (refreshError) {
                    console.error("Refresh token failed:", refreshError);
                    // Handle refresh token failure (e.g., redirect to login)
                    localStorage.removeItem("token");
                    localStorage.removeItem("refresh_token");
                    window.location.href = "/login"; // Redirect to login page
                }
            } else {
                // If no refresh token is available, redirect to login
                window.location.href = "/login";
            }
        }

        return Promise.reject(error);
    }
);

export default api;