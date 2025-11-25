import { useDispatch } from "react-redux";
import { clearToast } from "../redux/slice/ToastSlice";
import { toast } from "react-toastify";
import type { ToastType } from "../redux/slice/ToastSlice";

// Custom hook để show toast và tự clear state
export const useShowToast = () => {
    const dispatch = useDispatch();

    const showToast = (message: string, type: ToastType) => {
        if (!message) return;

        switch (type) {
            case "success":
                toast.success(message);
                break;
            case "error":
                toast.error(message);
                break;
            case "warning":
                toast.warning(message);
                break;
            default:
                break;
        }

        // Clear toast state trong Redux sau khi show
        dispatch(clearToast());
    };

    return { showToast };
};
