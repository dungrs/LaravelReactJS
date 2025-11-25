import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { store } from "./redux/Store";
import { Provider } from "react-redux";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import { ToastContainer } from "react-toastify";
import { ToastProvider } from "./contexts/ToastContext";

const router = createBrowserRouter([
    {
        path: "/admin",
        element: <Login />,
    },
    {
        path: "/dashboard",
        element: <Dashboard />,
    },
]);

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <ToastProvider>
            <RouterProvider router={router} />
            <ToastContainer />
        </ToastProvider>
    </Provider>

    // <StrictMode>
    // </StrictMode>
);
