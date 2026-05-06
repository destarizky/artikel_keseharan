import React, { useState, useEffect } from "react";
import illustration from "/storage/app/public/images/ilustrasi1.png";
import logo from "/storage/app/public/Icon/IconLogo.png";
import ChangePassword from "./ChangePassword";
import Register from "./Register";
import ActivationSuccess from "./ActivationSuccess";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [currentPage, setCurrentPage] = useState("login");
    const [userEmail, setUserEmail] = useState("");
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        rememberMe: false,
    });

    // Check URL parameters to determine initial page
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const page = urlParams.get("page");
        if (page === "register") {
            setCurrentPage("register");
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const safeName = formData.username?.trim() || "User";
        localStorage.setItem("eh_user_name", safeName);
        window.location.href = "/";
    };

    const handleForgotPassword = () => {
        setCurrentPage("changePassword");
    };

    const handleGoToRegister = () => {
        setCurrentPage("register");
    };

    const handleBackToLogin = () => {
        setCurrentPage("login");
    };

    const handleBackToRegister = () => {
        setCurrentPage("register");
    };

    const handleGoToActivationSuccess = () => {
        setCurrentPage("activationSuccess");
    };

    const handleLoginFromActivation = () => {
        setCurrentPage("login");
    };

    const handleBackToHome = () => {
        window.location.href = "/";
    };

    if (currentPage === "changePassword") {
        return <ChangePassword onBack={handleBackToLogin} />;
    }

    if (currentPage === "register") {
        return (
            <Register
                onBackToLogin={handleBackToLogin}
                onRegisterSuccess={handleGoToActivationSuccess}
            />
        );
    }

    if (currentPage === "activationSuccess") {
        return (
            <ActivationSuccess
                onBackToLogin={handleBackToLogin}
                onLogin={handleLoginFromActivation}
            />
        );
    }

    return (
        <div className="min-h-screen flex">
            <div className="hidden lg:flex lg:w-1/2 bg-[#1e3a5f] flex-col relative">
                <div className="absolute top-8 left-8 flex items-center space-x-3 z-10">
                    <img
                        src={logo}
                        alt="Logo"
                        className="w-12 h-12 rounded-full"
                    />
                    <div>
                        <h3 className="text-sm font-bold text-white">
                            Edukasi Kesehatan
                        </h3>
                        <p className="text-xs text-green-200">
                            Artikel Edukasi Sehat
                        </p>
                    </div>
                </div>

                <div className="flex flex-1 flex-col justify-center items-center px-8">
                    <div className="flex justify-center mb-8">
                        <img
                            src={illustration}
                            alt="Ilustrasi Login"
                            className="w-[300px] h-auto"
                        />
                    </div>

                    {/* Welcome Text */}
                    <div className="text-left max-w-md">
                        <h1 className="text-3xl font-bold text-white mb-4">
                            WELCOME!
                        </h1>
                        <p className="text-base text-white/90 mb-8 leading-relaxed">
                            Your health journey starts here, discover insights
                            that inspire a better lifestyle.
                        </p>

                        {/* Dots Indicator */}
                        <div className="flex justify-start space-x-2">
                            <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                            <span className="w-3 h-3 bg-white/30 rounded-full"></span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-8 relative">
                {/* Back Button */}
                <div className="absolute top-8 left-8">
                    <button
                        type="button"
                        onClick={handleBackToHome}
                        className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition duration-200"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        <span className="text-sm font-medium">Back</span>
                    </button>
                </div>

                <div className="max-w-md w-full">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex justify-center items-center mb-8">
                        <img
                            src={logo}
                            alt="Logo"
                            className="w-10 h-10 rounded-full mr-3"
                        />
                        <div>
                            <h3 className="text-sm font-bold text-[#1e3a5f]">
                                Edukasi Kesehatan
                            </h3>
                            <p className="text-xs text-green-600">
                                Artikel Edukasi Sehat
                            </p>
                        </div>
                    </div>

                    {/* Login Form */}
                    <div>
                        <h2 className="text-2xl font-bold text-green-600 mb-2 text-center">
                            LOGIN
                        </h2>
                        <p className="text-gray-600 mb-8 text-center">
                            Enter your account details
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Username Input */}
                            <div>
                                <label className="block text-sm font-medium text-green-600 mb-2">
                                    Username*
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg
                                            className="w-5 h-5 text-green-500"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    <input
                                        type="text"
                                        value={formData.username}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                username: e.target.value,
                                            })
                                        }
                                        className="w-full pl-10 pr-4 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-400"
                                        placeholder="Username"
                                        required
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    Enter your username
                                </p>
                            </div>

                            {/* Password Input */}
                            <div>
                                <label className="block text-sm font-medium text-green-600 mb-2">
                                    Password*
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <svg
                                            className="w-5 h-5 text-green-500"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </div>
                                    <input
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        value={formData.password}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                password: e.target.value,
                                            })
                                        }
                                        className="w-full pl-10 pr-12 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-400"
                                        placeholder="Password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showPassword ? (
                                            <svg
                                                className="w-5 h-5 text-gray-400 hover:text-green-500"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                className="w-5 h-5 text-gray-400 hover:text-green-500"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    Enter your password
                                </p>
                            </div>

                            {/* Remember Me and Forgot Password */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input
                                        id="remember-me"
                                        type="checkbox"
                                        checked={formData.rememberMe}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                rememberMe: e.target.checked,
                                            })
                                        }
                                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                                    />
                                    <label
                                        htmlFor="remember-me"
                                        className="ml-2 block text-sm text-gray-700"
                                    >
                                        Remember me
                                    </label>
                                </div>
                                <div>
                                    <a
                                        href="#"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleForgotPassword();
                                        }}
                                        className="text-sm text-green-600 hover:text-green-700 font-medium"
                                    >
                                        Forgot Password?
                                    </a>
                                </div>
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-lg"
                            >
                                LOGIN
                            </button>

                            {/* Sign Up Link */}
                            <div className="text-center text-sm">
                                <span className="text-gray-600">
                                    Don't have an account?{" "}
                                </span>
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleGoToRegister();
                                    }}
                                    className="text-green-600 hover:text-green-700 font-medium"
                                >
                                    Sign up
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
