import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { login } from "../services/AuthService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToast } from "../redux/slice/ToastSlice";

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

    const onSubmit: SubmitHandler<Inputs> = async (payload) => {
        const logged = await login(payload);

        if (logged === true) {
            navigate('/dashboard');
            dispatch(setToast({message: 'Đăng nhập hệ thống thành công', type: 'success'}))
        } 
    };

    return (
        <>
            <div className="flex items-center justify-center min-h-screen py-16 bg-cover bg-auth-pattern font-public">
                <div className="mb-0 border lg:w-[500px] card shadow-none">
                    <div className="!px-10 !py-12 card-body">
                        {/* TIÊU ĐỀ */}
                        <div className="mt-6 text-center">
                            <h4 className="mb-2 text-purple-500">
                                Welcome Back!
                            </h4>
                            <p className="text-slate-500">
                                Đăng nhập để tiếp tục truy cập hệ thống.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="mt-10"
                            id="signInForm"
                        >
                            {/* USERNAME FIELD */}
                            <div className="mb-3">
                                <label
                                    htmlFor="username"
                                    className="inline-block mb-2 text-base font-medium"
                                >
                                    Tên đăng nhập
                                </label>

                                <input
                                    {...register("username", {
                                        required:
                                            "Vui lòng nhập tên đăng nhập hoặc email",
                                    })}
                                    type="text"
                                    id="username"
                                    className="form-input border-slate-200 focus:outline-none focus:border-custom-500 disabled:bg-slate-100 disabled:border-slate-300 disabled:text-slate-500 placeholder:text-slate-400"
                                    placeholder="Nhập tên đăng nhập hoặc email"
                                />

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
                                <label
                                    htmlFor="password"
                                    className="inline-block mb-2 text-base font-medium"
                                >
                                    Mật khẩu
                                </label>

                                <input
                                    {...register("password", {
                                        required: "Vui lòng nhập mật khẩu",
                                        minLength: {
                                            value: 8,
                                            message:
                                                "Mật khẩu phải có ít nhất 8 ký tự",
                                        },
                                    })}
                                    type="password"
                                    id="password"
                                    className="form-input border-slate-200 focus:outline-none focus:border-custom-500 disabled:bg-slate-100 disabled:border-slate-300 disabled:text-slate-500 placeholder:text-slate-400"
                                    placeholder="Nhập mật khẩu"
                                />

                                {errors.password && (
                                    <div
                                        id="password-error"
                                        className="mt-1 text-sm text-red-500"
                                    >
                                        {errors.password.message}
                                    </div>
                                )}
                            </div>

                            {/* BUTTON FIELD */}
                            <div className="mt-5">
                                <button
                                    type="submit"
                                    className="w-full text-white btn bg-custom-500 border-custom-500 hover:text-white hover:bg-custom-600 hover:border-custom-600 focus:text-white focus:bg-custom-600 focus:border-custom-600 focus:ring focus:ring-custom-100 active:text-white active:bg-custom-600 active:border-custom-600 active:ring active:ring-custom-100"
                                >
                                    Đăng nhập
                                </button>
                            </div>

                            {/* SOCIAL LOGIN SECTION */}
                            <div className="relative text-center my-9 before:absolute before:top-3 before:left-0 before:right-0 before:border-t before:border-t-slate-200">
                                <h5 className="inline-block px-2 py-0.5 text-sm bg-white text-slate-500 rounded relative">
                                    Hoặc đăng nhập bằng
                                </h5>
                            </div>

                            {/* REGISTER LINK */}
                            <div className="mt-10 text-center">
                                <p className="mb-0 text-slate-500 text-15">
                                    Bạn chưa có tài khoản?{" "}
                                    <a
                                        href="auth-register-basic.html"
                                        className="font-semibold underline transition-all duration-150 ease-linear text-slate-500 hover:text-custom-500"
                                    >
                                        Đăng ký ngay
                                    </a>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
