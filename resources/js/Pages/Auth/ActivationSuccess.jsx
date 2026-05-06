import React from "react";
import illustration from "/storage/app/public/images/ilustrasi5.png";
import logo from "/storage/app/public/Icon/IconLogo.png";

export default function ActivationSuccess({ onBackToLogin, onLogin }) {
    const handleLogin = () => {
        if (onLogin) {
            onLogin();
        }
    };

    const handleBack = () => {
        if (onBackToLogin) {
            onBackToLogin();
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Illustration */}
            <div className="hidden lg:flex lg:w-1/2 bg-[#1e3a5f] flex-col relative">
                <div className="absolute top-8 left-8 flex items-center space-x-3 z-10">
                    <img
                        src={logo}
                        alt="Logo"
                        className="w-10 h-10 rounded-full"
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

                {/* Main Illustration Container */}
                <div className="flex-1 flex items-center justify-center p-8">
                    <div className="max-w-sm w-full">
                        <img
                            src={illustration}
                            alt="Activation Success Illustration"
                            className="w-full h-auto object-contain mx-auto"
                        />
                    </div>
                </div>
            </div>

            {/* Right Side - Success Message */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-8 relative">
                {/* Back Button */}
                <div className="absolute top-8 left-8">
                    <button
                        type="button"
                        onClick={handleBack}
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

                <div className="max-w-md w-full mt-16">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex justify-center items-center mb-6">
                        <img
                            src={logo}
                            alt="Logo"
                            className="w-8 h-8 rounded-full mr-2"
                        />
                        <div>
                            <h3 className="text-xs font-bold text-[#1e3a5f]">
                                Edukasi Kesehatan
                            </h3>
                            <p className="text-xs text-green-600">
                                Artikel Edukasi Sehat
                            </p>
                        </div>
                    </div>

                    {/* Success Content */}
                    <div className="text-center">
                        {/* Success Icon */}
                        <div className="flex justify-center mb-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-8 h-8 text-green-600"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </div>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold text-green-600 mb-4">
                            ACTIVATION SUCCESS
                        </h2>

                        {/* Description */}
                        <p className="text-gray-600 mb-8 text-sm leading-relaxed">
                            Congratulations! Your Account has been successfully
                            activated. Please log in using your registered email
                            and password to start using our services!
                        </p>

                        {/* Login Button */}
                        <button
                            onClick={handleLogin}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg"
                        >
                            LOGIN
                        </button>

                        {/* Additional Info */}
                        <div className="mt-6 text-xs text-gray-500">
                            <p>Welcome to Edukasi Kesehatan!</p>
                            <p>Start exploring our health education articles</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
