import axiosInstance from "../configs/Axios";
import { handleAxiosError } from "../helpers/AxiosHelper";

type LoginPayload = {
    username: string;
    password: string;
};

// Đánh dấu async để có thể dùng await
const login = async (payload: LoginPayload): Promise<boolean> => {
    try {
        await axiosInstance.post("auth/login", payload);
        return true;
    } catch (error) {
        handleAxiosError(error)
        return false;
    }
};

export { login };
