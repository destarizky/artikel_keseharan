import React, { useState, useRef, useEffect } from "react";
import illustration from "/storage/app/public/images/ilustrasi4.png";
import logo from "/storage/app/public/Icon/IconLogo.png";

export default function Verification({
    onBackToRegister,
    email = "test@test123@u.com",
    onGoToActivationSuccess,
}) {
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const [isResending, setIsResending] = useState(false);
    const [timer, setTimer] = useState(60);
    const [showNotification, setShowNotification] = useState(false);
    const inputRefs = useRef([]);

    useEffect(() => {
        // Auto focus first input
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }

        // Timer countdown
        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const handleInputChange = (index, value) => {
        if (value.length > 1) return; // Only allow single character

        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);

        // Auto focus next input
        if (value && index < 5 && inputRefs.current[index + 1]) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedText = e.clipboardData.getData("text").slice(0, 6);
        const newCode = pastedText
            .split("")
            .concat(Array(6).fill(""))
            .slice(0, 6);
        setCode(newCode);

        // Focus last filled input or next empty input
        const lastFilledIndex = Math.min(pastedText.length, 5);
        if (inputRefs.current[lastFilledIndex]) {
            inputRefs.current[lastFilledIndex].focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const verificationCode = code.join("");

        if (verificationCode.length !== 6) {
            alert("Please enter the complete 6-digit code");
            return;
        }

        console.log("Verification code:", verificationCode);

        // Navigate to activation success page
        if (onGoToActivationSuccess) {
            onGoToActivationSuccess();
        }
    };

    const handleResendCode = async () => {
        setIsResending(true);
        setTimer(60);

        // Simulate API call
        setTimeout(() => {
            setIsResending(false);
            setShowNotification(true);

            // Hide notification after 5 seconds
            setTimeout(() => {
                setShowNotification(false);
            }, 5000);
        }, 2000);
    };

    return (
        <div className="min-h-screen flex relative">
            {/* Notification */}
            {showNotification && (
                <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-white border border-blue-200 rounded-lg shadow-lg p-4 max-w-md w-full mx-4">
                    <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                                <svg
                                    className="w-4 h-4 text-blue-600"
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
                            <h3 className="text-sm font-medium text-blue-800 mb-1">
                                Send a new code
                            </h3>
                            <p className="text-sm text-blue-600">
                                We have sent you the latest activation code,
                                please check your email again.
                            </p>
                        </div>
                        <button
                            onClick={() => setShowNotification(false)}
                            className="flex-shrink-0 text-blue-400 hover:text-blue-600"
                        >
                            <svg
                                className="w-4 h-4"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            )}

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
                    <div className="max-w-md w-full">
                        <img
                            src={illustration}
                            alt="Verification Illustration"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>
            </div>

            {/* Right Side - Verification Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center bg-gray-50 px-8 relative">
                {/* Back Button */}
                <div className="absolute top-8 left-8">
                    <button
                        type="button"
                        onClick={onBackToRegister}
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
                    <div className="lg:hidden flex justify-center items-center mb-4">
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

                    {/* Verification Form */}
                    <div>
                        <h2 className="text-xl font-bold text-green-600 mb-1 text-center">
                            VERIFICATION
                        </h2>
                        <p className="text-gray-600 mb-1 text-center text-sm">
                            Please check your email, we have sent a code to{" "}
                            {email}.
                        </p>
                        <p className="text-gray-600 mb-6 text-center text-sm">
                            Enter it below
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Code Input */}
                            <div>
                                <div className="flex justify-center space-x-3 mb-2">
                                    {code.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={(el) =>
                                                (inputRefs.current[index] = el)
                                            }
                                            type="text"
                                            value={digit}
                                            onChange={(e) =>
                                                handleInputChange(
                                                    index,
                                                    e.target.value
                                                )
                                            }
                                            onKeyDown={(e) =>
                                                handleKeyDown(index, e)
                                            }
                                            onPaste={
                                                index === 0
                                                    ? handlePaste
                                                    : undefined
                                            }
                                            className="w-12 h-12 text-center text-lg font-semibold border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            maxLength={1}
                                        />
                                    ))}
                                </div>
                                <p className="text-xs text-green-600 text-center">
                                    Please enter the one-time password that we
                                    sent to your email
                                </p>
                            </div>

                            {/* Continue Button */}
                            <button
                                type="submit"
                                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-4 rounded-lg transition duration-200 shadow-lg"
                            >
                                CONTINUE
                            </button>

                            {/* Resend Code */}
                            <div className="text-center text-sm">
                                <span className="text-gray-600">
                                    Didn't get a code?{" "}
                                </span>
                                {timer > 0 ? (
                                    <span className="text-gray-500">
                                        Resend in {timer}s
                                    </span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResendCode}
                                        disabled={isResending}
                                        className="text-green-600 hover:text-green-700 font-medium disabled:opacity-50"
                                    >
                                        {isResending
                                            ? "Sending..."
                                            : "Send a new code"}
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
