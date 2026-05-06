import React from "react";

export default function OverviewChart() {
    // Data simulasi untuk grafik pengunjung (misalnya selama seminggu)
    const data = [
        { label: "Sen", value: 45, height: "h-[45%]" },
        { label: "Sel", value: 70, height: "h-[70%]" },
        { label: "Rab", value: 55, height: "h-[55%]" },
        { label: "Kam", value: 90, height: "h-[90%]" },
        { label: "Jum", value: 65, height: "h-[65%]" },
        { label: "Sab", value: 40, height: "h-[40%]" },
        { label: "Min", value: 85, height: "h-[85%]" },
    ];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-full">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                        Statistik Pengunjung
                    </h3>
                    <p className="text-sm text-gray-500">
                        Jumlah kunjungan dalam 7 hari terakhir
                    </p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    Mingguan
                </span>
            </div>

            {/* Mockup Chart using CSS */}
            <div className="h-64 flex items-end justify-between gap-2 mt-6 pt-4 border-t border-gray-100">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="w-full flex flex-col items-center justify-end h-full gap-2 group relative"
                    >
                        {/* Tooltip on hover */}
                        <div className="absolute -top-8 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            {item.value}K
                        </div>
                        {/* Bar */}
                        <div
                            className={`w-full bg-green-500 hover:bg-green-600 rounded-t-sm transition-all duration-300 ${item.height}`}
                        ></div>
                        {/* Label */}
                        <span className="text-xs text-gray-500 font-medium">
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
