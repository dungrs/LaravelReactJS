import React from "react";
import { Outlet } from "react-router-dom";
import { useEffect } from "react"
// import { useToast } from "../contexts/ToastContext"
import type { RootState } from "../redux/Store"
import { useSelector } from "react-redux"
import { useLoadScript, useShowToast } from "../helpers/MyHelper"
import Aside from "./aside";

const Layout: React.FC = () => {
    const { showToast } = useShowToast();
    const { message, type } = useSelector((state: RootState) => state.toast)

    useEffect(() => {
        // Sử dụng context
        // showError('Đăng nhập vào hệ thống thành công!');

        // Sử dụng redux
        showToast(message, type)
        
    }, [message, type])

    useLoadScript([
        '/src/assets/libs/choices/choices.min.js',
        '/src/assets/libs/lucide/umd/lucide.js',
        '/src/assets/libs/popperjs/core/umd/popper.min.js',
        '/src/assets/libs/simplebar/simplebar.min.js',
        '/src/utils/app.js',
        '/src/utils/starcode.bundle.js'
    ])

    return (
        <>  
            <Aside />
            <div className="main-content">
                <Outlet />
            </div>
        </>
    )
}

export default Layout;