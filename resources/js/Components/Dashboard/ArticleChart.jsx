import React, { useState } from "react";

export default function ArticleChart() {
    // Data simulasi unggahan artikel 12 bulan (Januari - Desember)
    const data = [
        { label: "Januari", value: 35, color: "#0f766e" }, // Teal 700
        { label: "Februari", value: 40, color: "#14b8a6" }, // Teal 500
        { label: "Maret", value: 30, color: "#3b82f6" }, // Blue 500
        { label: "April", value: 45, color: "#6366f1" }, // Indigo 500
        { label: "Mei", value: 50, color: "#8b5cf6" }, // Violet 500
        { label: "Juni", value: 40, color: "#d946ef" }, // Fuchsia 500
        { label: "Juli", value: 55, color: "#ec4899" }, // Pink 500
        { label: "Agustus", value: 65, color: "#f43f5e" }, // Rose 500
        { label: "September", value: 35, color: "#f97316" }, // Orange 500
        { label: "Oktober", value: 25, color: "#eab308" }, // Yellow 500
        { label: "November", value: 30, color: "#84cc16" }, // Lime 500
        { label: "Desember", value: 30, color: "#22c55e" }, // Green 500
    ];

    // State untuk menyimpan bulan yang sedang diklik (aktif)
    const [activeData, setActiveData] = useState(null);

    // Hitung total seluruh bulan
    const total = data.reduce((acc, curr) => acc + curr.value, 0);

    // Variabel kalkulasi SVG
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const strokeWidth = 14;
    const gap = 1.5; // Gap sedikit lebih kecil karena ada 12 segmen

    // Menghitung panjang dan letak offset tiap segmen
    let currentOffset = 0;
    const segments = data.map((item) => {
        const width = (item.value / total) * circumference;
        const segment = {
            ...item,
            width,
            offset: currentOffset,
        };
        currentOffset -= width;
        return segment;
    });

    const handleSegmentClick = (item) => {
        // Toggle: Jika diklik bulan yang sama, batalkan pilihan (kembali ke Total)
        setActiveData(activeData?.label === item.label ? null : item);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-full flex flex-col relative w-full items-center justify-center">
            {/* Triple dot menu */}
            <div className="absolute top-6 right-6 text-gray-400 cursor-pointer hover:text-gray-600">
                <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" />
                </svg>
            </div>

            {/* Title */}
            <div className="self-start w-full mb-6">
                <h3 className="text-gray-600 font-bold text-lg leading-tight">
                    Artikel Perbulan
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-medium">
                    Tahun 2026
                </p>
            </div>

            {/* SVG Donut Chart */}
            <div className="relative w-56 h-56 flex items-center justify-center">
                <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full transform -rotate-90"
                >
                    {/* Inner stroke ring matching image style */}
                    <circle
                        cx="50"
                        cy="50"
                        r="27"
                        fill="transparent"
                        stroke="#e5e7eb"
                        strokeWidth="1"
                    />

                    {/* Segments Generator */}
                    {segments.map((seg, index) => {
                        const isActive = activeData?.label === seg.label;
                        return (
                            <circle
                                key={index}
                                cx="50"
                                cy="50"
                                r={radius}
                                fill="transparent"
                                stroke={seg.color}
                                strokeWidth={
                                    isActive ? strokeWidth + 2 : strokeWidth
                                }
                                strokeDasharray={`${Math.max(0, seg.width - gap)} ${circumference}`}
                                strokeDashoffset={seg.offset}
                                strokeLinecap="butt"
                                className="cursor-pointer transition-all duration-300 outline-none"
                                onClick={() => handleSegmentClick(seg)}
                                style={{
                                    opacity: activeData && !isActive ? 0.3 : 1,
                                    transformOrigin: "50px 50px",
                                }}
                            />
                        );
                    })}
                </svg>

                {/* Inner Text (Interactive Content) */}
                <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
                    <span className="text-lg font-bold text-gray-800 leading-none">
                        {activeData ? activeData.label : "Bulanan"}
                    </span>
                    <span className="text-gray-600 text-xl font-bold leading-none mt-2">
                        {activeData ? activeData.value : total}
                    </span>
                </div>
            </div>

            {/* Legend */}
            <div className="mt-8 grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-x-2 gap-y-3 px-2 w-full">
                {data.map((item, index) => {
                    const isActive = activeData?.label === item.label;
                    return (
                        <div
                            key={index}
                            className={`flex items-center space-x-1.5 cursor-pointer transition-opacity ${
                                activeData && !isActive
                                    ? "opacity-40"
                                    : "hover:opacity-80"
                            }`}
                            onClick={() => handleSegmentClick(item)}
                        >
                            <span
                                className={`w-3 h-3 rounded-full shrink-0 ${isActive ? "ring-2 ring-offset-1 ring-gray-300" : ""}`}
                                style={{ backgroundColor: item.color }}
                            ></span>
                            <span
                                className="text-[11px] text-gray-600 font-semibold truncate"
                                title={item.label}
                            >
                                {item.label.substring(0, 3)}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Helper Text */}
            <div className="text-[10px] text-gray-400 mt-4 text-center w-full">
                *Klik pada grafik atau legend untuk melihat detail bulan
            </div>
        </div>
    );
}
