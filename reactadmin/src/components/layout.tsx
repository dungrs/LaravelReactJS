import React from "react";
import { Outlet } from "react-router-dom";
import { useEffect } from "react"
// import { useToast } from "../contexts/ToastContext"
import type { RootState } from "../redux/Store"
import { useSelector } from "react-redux"
import { useShowToast } from "../helpers/MyHelper"

const Layout: React.FC = () => {
    const { showToast } = useShowToast();
    const { message, type } = useSelector((state: RootState) => state.toast)

    useEffect(() => {
        // Sử dụng context
        // showError('Đăng nhập vào hệ thống thành công!');

        // Sử dụng redux
        showToast(message, type)
        
    }, [message, type])

    return (
        <>
            Đây là trang layout tổng
            <Outlet />
        </>
    )
}

export default Layout;