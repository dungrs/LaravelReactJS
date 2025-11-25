import axios from "axios";

// Cấu hình đường dẫn API
const axiosInstance = axios.create({
    baseURL: 'http://127.0.0.1:8000/api/v1',
    headers: {
        'Content-Type': 'application/json'
    }
})

// Cấu hình lại để lấy luôn data được trả về
axiosInstance.interceptors.response.use(
    response => {
        return response.data ? response.data : response
    },
    error => {
        // const { response } = error

        // if (response.status === 401) {

        //     // refresh token ở đây 
        // }

        return Promise.reject(error)
    }
)

export default axiosInstance