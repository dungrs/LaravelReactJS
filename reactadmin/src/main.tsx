import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { store } from "./redux/Store";
import { Provider } from "react-redux";

import { ToastContainer } from "react-toastify";
// import { ToastProvider } from "./contexts/ToastContext";
import AuthMiddleware from "./middleware/AuthMiddleware";
import LoginMiddleware from "./middleware/LoginMiddleware";

import Layout from "./components/layout";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import User from "./pages/user/user/view";
import UserCatalogue from "./pages/user/catalogue/view";

const router = createBrowserRouter([
    {
        path: "/admin",
        element: (
            <LoginMiddleware>
                <Login />
            </LoginMiddleware>
        ),
    },
    {
        path: "/",
        element: (
            <AuthMiddleware>
                <Layout />
            </AuthMiddleware>
        ),
        children: [
            { path: "/dashboard", element: <Dashboard />,},
            { path: "/user/catalogue/index", element: <UserCatalogue />,},
            { path: "/user/index", element: <User />,},
        ]
    },
]);

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <RouterProvider router={router} />
        <ToastContainer />
    </Provider>

    // <StrictMode>
    // </StrictMode>
);
