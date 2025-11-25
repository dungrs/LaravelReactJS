import React, { createContext, useContext, ReactNode } from "react";
import { toast, ToastOptions } from "react-toastify";

// Kiểu dữ liệu cho context — định nghĩa các hàm toast mà toàn ứng dụng có thể dùng
interface ToastContextType {
    showSuccess: (message: string, options?: ToastOptions) => void; // toast success
    showError: (message: string, options?: ToastOptions) => void;   // toast error
    showInfo: (message: string, options?: ToastOptions) => void;    // toast info
}

// Tạo context, mặc định là undefined để có thể kiểm tra nếu dùng sai
const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Kiểu props của Provider — nhận vào children (các component con)
interface ToastProviderProps {
    children: ReactNode;
}

// Provider — bao bọc toàn bộ ứng dụng để cung cấp hàm toast cho mọi component
const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {

    // Hàm toast success — dùng trực tiếp từ react-toastify
    const showSuccess = (message: string, options?: ToastOptions) => {
        toast.success(message, options);
    };

    // Hàm toast error
    const showError = (message: string, options?: ToastOptions) => {
        toast.error(message, options);
    };

    // Hàm toast info
    const showInfo = (message: string, options?: ToastOptions) => {
        toast.info(message, options);
    };

    return (
        // Truyền các hàm showSuccess, showError, showInfo xuống tất cả component con
        <ToastContext.Provider value={{ showSuccess, showError, showInfo }}>
            {children}
        </ToastContext.Provider>
    );
};

// Custom Hook để sử dụng ToastContext
const useToast = () => {
    // Lấy giá trị context
    const context = useContext(ToastContext);

    // Nếu context không tồn tại → nghĩa là component không nằm trong ToastProvider
    if (!context) {
        throw new Error("useToast phải được dùng bên trong ToastProvider!");
    }

    return context; // Trả về object chứa các hàm toast
};

export { ToastProvider, useToast };
