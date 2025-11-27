import type { User } from "@/types/User";
import axios from "../configs/Axios";
import { handleAxiosError } from "../helpers/AxiosHelper";

type LoginPayload = {
    username: string;
    password: string;
};

type LoginResponse = {
    success: boolean;
    data?: User;
};

// Hàm login
const login = async (payload: LoginPayload): Promise<LoginResponse> => {
    try {
        const response = await axios.post("auth/login", payload);
        // Giả sử backend trả về { user, token }
        return {
            success: true,
            data: response.data.user,
        };
    } catch (error) {
        handleAxiosError(error);
        return {
            success: false,
        };
    }
};

// Lấy thông tin user hiện tại
const fetchUser = async (): Promise<LoginResponse> => {
    try {
        const response = await axios.get("/auth/me");
        return {
            success: true,
            data: response.data
        };
    } catch (error) {
        handleAxiosError(error);
        return {
            success: false
        };
    }
};

export { login, fetchUser };
