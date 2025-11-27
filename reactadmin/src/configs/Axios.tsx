import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

const apiCall: AxiosInstance = axios.create({
    baseURL: "http://127.0.0.1:8000/api/v1",
    withCredentials: true, // gửi cookie kèm request
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

// Hàm refresh token
const refreshToken = async (): Promise<string> => {
    try {
        const response = await apiCall.post("/auth/refresh");
        const newAccessToken = response.data.access_token;

        // Lưu token mới vào memory / Redux nếu cần
        // Ví dụ: store.dispatch(setAccessToken(newAccessToken));

        return newAccessToken;
    } catch (error) {
        throw new Error("Không thể khởi tạo lại access token!");
    }
};

// Interceptor để handle 401
apiCall.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        // Chỉ handle lỗi 401 và chưa retry
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const newAccessToken = await refreshToken();

                // Cập nhật header Authorization mới
                originalRequest.headers = {
                    ...originalRequest.headers,
                    Authorization: `Bearer ${newAccessToken}`,
                };

                // Retry request gốc với token mới
                return apiCall(originalRequest);
            } catch (err) {
                // Nếu refresh token thất bại, logout user hoặc redirect login
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
);

export default apiCall;
