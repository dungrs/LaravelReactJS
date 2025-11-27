import { PropsWithChildren, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../redux/Store";
import { useSelector, useDispatch } from "react-redux";

import { fetchUser } from "@/services/AuthService";
import { setAuthLogin, setAuthLogout } from "@/redux/slice/AuthSlice";

type ProtectedRouteProps = PropsWithChildren;

const AuthMiddleware = ({ children }: ProtectedRouteProps) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isAuthenticated, user } = useSelector(
        (state: RootState) => state.auth
    );

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const res = await fetchUser();

                if (res.success && res.data) {
                    dispatch(setAuthLogin(res.data)); // ✔️ Lưu user vào Redux
                } else {
                    dispatch(setAuthLogout());
                    navigate("/admin"); // Chuyển về trang login
                }
            } catch {
                dispatch(setAuthLogout());
                navigate("/admin");
            }
        };

        // Chỉ fetch khi user chưa có dữ liệu (F5)
        if (!user && !isAuthenticated) {
            verifyUser();
        }
    }, []); // chỉ chạy 1 lần khi F5

    // Khi chưa xác thực: không render gì cả
    if (!isAuthenticated || !user) {
        return null;
    }

    // Khi đã có thông tin user
    return children;
};

export default AuthMiddleware;
