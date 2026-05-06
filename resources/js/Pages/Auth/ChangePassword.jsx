import React, { useState } from "react";
import illustration from "/storage/app/public/images/Ilustrasi2.svg"; // ilustrasi password
import logo from "/storage/app/public/Icon/IconLogo.png"; // logo di pojok kiri atas

export default function ChangePassword({ onBack }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        newPassword: "",
        confirmPassword: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validasi password match
        if (formData.newPassword !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        // Tampilkan modal konfirmasi
        setShowModal(true);
    };

    const handleConfirmChange = () => {
        // Backend functionality will be implemented later
        console.log("Password changed:", formData);
        setShowModal(false);
        // Reset form
        setFormData({
            newPassword: "",
            confirmPassword: "",
        });
        // Navigate back to login page after successful change
        if (onBack) {
            onBack();
        }
        alert("Password has been changed successfully!");
    };

    const handleCancel = () => {
        setShowModal(false);
    };

    const handleBack = () => {
        // Navigate back to login page
        if (onBack) {
            onBack();
        } else {
            console.log("Back button clicked");
        }
    };

    return (
        <>
            <div className={`min-h-screen flex ${showModal ? "blur-sm" : ""}`}>
                {/* Left Side - Illustration */}
                <div className="hidden lg:flex lg:w-1/2 bg-[#1e3a5f] flex-col relative">
                    {/* Logo */}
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

                    {/* Main Content */}
                    <div className="flex flex-1 flex-col justify-center items-center px-8">
                        {/* Illustration */}
                        <div className="flex justify-center mb-8">
                            <img
                                src={illustration}
                                alt="Ilustrasi Change Password"
                                className="w-[400px] h-auto"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Side - Change Password Form */}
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

                        {/* Change Password Form */}
                        <div>
                            <h2 className="text-2xl font-bold text-green-600 mb-2 text-center">
                                CHANGE PASSWORD
                            </h2>
                            <p className="text-gray-600 mb-8 text-center">
                                Enter the new password
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* New Password Input */}
                                <div>
                                    <label className="block text-sm font-medium text-green-600 mb-2">
                                        New Password*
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
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            value={formData.newPassword}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    newPassword: e.target.value,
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
                                        Enter your new password
                                    </p>
                                </div>

                                {/* Password Confirmation Input */}
                                <div>
                                    <label className="block text-sm font-medium text-green-600 mb-2">
                                        Password Confirmation*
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
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            value={formData.confirmPassword}
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    confirmPassword:
                                                        e.target.value,
                                                })
                                            }
                                            className="w-full pl-10 pr-12 py-3 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder-gray-400"
                                            placeholder="Password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        >
                                            {showConfirmPassword ? (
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
                                        Enter your new password confirmation
                                    </p>
                                </div>

                                {/* Change Button */}
                                <button
                                    type="submit"
                                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 shadow-lg"
                                >
                                    CHANGE
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Confirmation Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl border">
                        <div className="flex items-start space-x-3 mb-4">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                    <svg
                                        className="w-6 h-6 text-blue-600"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold text-blue-600 mb-3">
                                    Are you absolutely sure?
                                </h3>
                                <p className="text-sm text-gray-700 leading-relaxed">
                                    This action cannot be undone. This will
                                    permanently change your password and remove
                                    your old password from our servers.
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-end space-x-3 mt-6">
                            <button
                                onClick={handleCancel}
                                className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition duration-200 font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmChange}
                                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
