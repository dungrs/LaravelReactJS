import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { login } from "../services/AuthService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToast } from "../redux/slice/ToastSlice";
import { useState } from "react";

import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { setAuthLogin } from "@/redux/slice/AuthSlice";

type Inputs = {
    username: string;
    password: string;
};

const Login = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<Inputs>();

    const [ loading, setLoading ] = useState<boolean>(false)

    const onSubmit: SubmitHandler<Inputs> = async (payload) => {
        setLoading(true); // Bật trạng thái loading

        try {
            const auth = await login(payload);
            if (auth.success === true) {
                navigate('/dashboard');
                dispatch(setToast({ message: 'Successfully logged in', type: 'success' }));
                dispatch(setAuthLogin(auth.data))
            } else {
                dispatch(setToast({ message: 'Login failed', type: 'error' }));
            }
        } catch (err) {
            dispatch(setToast({ message: 'Something went wrong', type: 'error' }));
        } finally {
            setLoading(false); // Tắt loading sau khi request xong
        }
    };

    return (
        <>  
            <div className="flex items-center justify-center min-h-screen py-16 lg:py-10 bg-slate-50 dark:bg-zink-800 dark:text-zink-100 font-public">
                <div className="relative">
                    <div className="absolute hidden opacity-50 ltr:-left-16 rtl:-right-16 -top-10 md:block">
                        <svg version="1.2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 125 316" width="125" height="316">
                            <title>&lt;Group&gt;</title>
                            <g id="&lt;Group&gt;">
                                <path id="&lt;Path&gt;" className="fill-custom-100/50 dark:fill-custom-950/50" d="m23.4 221.8l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-100 dark:fill-custom-950" d="m31.2 229.6l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-200/50 dark:fill-custom-900/50" d="m39 237.4l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-200/75 dark:fill-custom-900/75" d="m46.8 245.2l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-200 dark:fill-custom-900" d="m54.6 253.1l-1.3-3.1v-315.4l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-300/50 dark:fill-custom-800/50" d="m62.4 260.9l-1.2-3.1v-315.4l1.2 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-300/75 dark:fill-custom-800/75" d="m70.3 268.7l-1.3-3.1v-315.4l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-300 dark:fill-custom-800" d="m78.1 276.5l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-400/50 dark:fill-custom-700/50" d="m85.9 284.3l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-400/75 dark:fill-custom-700/75" d="m93.7 292.1l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-400 dark:fill-custom-700" d="m101.5 299.9l-1.3-3.1v-315.3l1.3 3.1z"></path>
                                <path id="&lt;Path&gt;" className="fill-custom-500/50 dark:fill-custom-600/50" d="m109.3 307.8l-1.3-3.1v-315.4l1.3 3.1z"></path>
                            </g>
                        </svg>
                    </div>
                    
            
                    <div className="mb-0 w-screen lg:mx-auto lg:w-[500px] card shadow-lg border-none shadow-slate-100 relative">
                        <div className="!px-10 !py-12 card-body">
                            <div className="mt-8 text-center">
                                <h4 className="mb-1 text-custom-500 dark:text-custom-500">Welcome Back !</h4>
                                <p className="text-slate-500 dark:text-zink-200">Sign in to continue to starcode.</p>
                            </div>
                    
                            <form 
                                onSubmit={handleSubmit(onSubmit)}
                                className="mt-10"
                                id="signInForm"
                            >
                                <div className="hidden px-4 py-3 mb-3 text-sm text-green-500 border border-green-200 rounded-md bg-green-50 dark:bg-green-400/20 dark:border-green-500/50" id="successAlert">
                                    You have <b>successfully</b> signed in.
                                </div>

                                {/* USERNAME FIELD */}
                                <div className="mb-3">
                                    <Label htmlFor="username">
                                        Username
                                    </Label>
                                    <Input 
                                        type="text" 
                                        placeholder="Enter your username or email"
                                        {...register("username", {
                                            required: "Please enter your username or email",
                                        })}
                                    >
                                    </Input>

                                    {errors.username && (
                                        <div
                                            id="username-error"
                                            className="mt-1 text-sm text-red-500"
                                        >
                                            {errors.username.message}
                                        </div>
                                    )}
                                </div>

                                {/* PASSWORD FIELD */}
                                <div className="mb-3">
                                    <Label htmlFor="password">
                                        Password
                                    </Label>
                                    <Input
                                        {...register("password", {
                                            required: "Please enter your password",
                                            minLength: {
                                                value: 8,
                                                message: "Password must be at least 8 characters",
                                            },
                                        })}
                                        type="password"
                                        placeholder="Enter your password"
                                    >
                                    </Input>

                                    {errors.password && (
                                        <div
                                            id="password-error"
                                            className="mt-1 text-sm text-red-500"
                                        >
                                            {errors.password.message}
                                        </div>
                                    )}
                                </div>

                                {/* BUTTON */}
                                <div className="mt-5">
                                    <Button 
                                        type="submit"
                                        disabled={loading}
                                    >
                                        {loading && (
                                            <svg
                                                className="w-4 h-4 mr-2 animate-spin"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                ></circle>
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                ></path>
                                            </svg>
                                        )}
                                        
                                        {loading ? "Processing..." : "Sign In"}
                                    </Button>
                                </div>

                                {/* SOCIAL LOGIN SECTION */}
                                <div className="relative text-center my-9 before:absolute before:top-3 before:left-0 before:right-0 before:border-t before:border-t-slate-200">
                                    <h5 className="inline-block px-2 py-0.5 text-sm bg-white text-slate-500 rounded relative">
                                        Or sign in with
                                    </h5>
                                </div>

                                {/* REGISTER LINK */}
                                <div className="mt-10 text-center">
                                    <p className="mb-0 text-slate-500 text-15">
                                        Don’t have an account?{" "}
                                        <a
                                            href="auth-register-basic.html"
                                            className="font-semibold underline transition-all duration-150 ease-linear text-slate-500 hover:text-custom-500"
                                        >
                                            Register now
                                        </a>
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
