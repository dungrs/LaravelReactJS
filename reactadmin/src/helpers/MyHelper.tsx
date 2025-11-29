import { useDispatch } from "react-redux";
import { clearToast } from "../redux/slice/ToastSlice";
import { toast } from "react-toastify";
import type { ToastType } from "../redux/slice/ToastSlice";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import sidebarItem from "@/constant/sidebar";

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

export const useLoadScript = (urls: string[]) => {
    useEffect(() => {
        const scripts: HTMLScriptElement[] = [];

        urls.forEach(url => {
            const script = document.createElement("script");
            script.src = url;
            script.async = true;
            document.body.appendChild(script);
            scripts.push(script);
        });

        return () => scripts.forEach(s => document.body.removeChild(s));
    }, [urls]);
}

export const useActiveBreadcrumb = () => {
    const location = useLocation();
    const pathname = location.pathname

    let activeItem = null
    let activeLink = null

    sidebarItem.forEach(section => {
        section.items.forEach(item => {
            item.links.forEach(link => {
                if (link.to === pathname) {
                    activeItem = item;
                    activeLink = link
                }
            })
        })
    });

    return {activeItem, activeLink }
}