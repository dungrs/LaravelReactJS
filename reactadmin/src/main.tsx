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

import {
    QueryClient,
    QueryClientProvider
} from 'react-query'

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

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            <ToastContainer />
        </QueryClientProvider>
    </Provider>
    // <StrictMode>
    // </StrictMode>
);
