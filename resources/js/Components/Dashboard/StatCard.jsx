import React from "react";

export default function StatCard({
    title,
    value,
    icon,
    bgColor = "bg-teal-100",
    textColor = "text-teal-600",
    compareText = "Dibandingkan bulan lalu",
    chartColor = "#0f766e",
}) {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between relative hover:shadow-md transition-shadow">
            {/* Triple dot menu icon placeholder */}
            <div className="absolute top-6 right-6 text-gray-400 cursor-pointer hover:text-gray-600">
                <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
                </svg>
            </div>

            <div className="mb-4">
                <h3 className="text-gray-600 font-medium text-base mb-4">
                    {title}
                </h3>

                <div className="flex items-center gap-4">
                    <div
                        className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center flex-shrink-0`}
                    >
                        <span
                            className={`[&>svg]:w-6 [&>svg]:h-6 ${textColor}`}
                        >
                            {icon}
                        </span>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-gray-800">
                            {value}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                            {compareText}
                        </div>
                    </div>
                </div>
            </div>

            {/* Sparkline Chart Mockup */}
            <div className="mt-4 pt-2 h-12 w-full relative">
                <svg
                    className="w-full h-full"
                    preserveAspectRatio="none"
                    viewBox="0 0 100 30"
                >
                    <path
                        d="M0,25 C10,20 15,30 25,15 C35,0 40,25 50,10 C60,-5 65,20 75,10 C85,0 90,25 100,5"
                        fill="none"
                        stroke={chartColor}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M0,25 C10,20 15,30 25,15 C35,0 40,25 50,10 C60,-5 65,20 75,10 C85,0 90,25 100,5 L100,30 L0,30 Z"
                        fill={`url(#gradient-${title.replace(/\s+/g, "")})`}
                    />
                    <defs>
                        <linearGradient
                            id={`gradient-${title.replace(/\s+/g, "")}`}
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                        >
                            <stop
                                offset="0%"
                                stopColor={chartColor}
                                stopOpacity="0.2"
                            />
                            <stop
                                offset="100%"
                                stopColor={chartColor}
                                stopOpacity="0"
                            />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </div>
    );
}
