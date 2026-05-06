import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend
} from "recharts";

const monthlyData = [
    { name: "Jan", Upload: 20, Draft: 10, Dihapus: 5 },
    { name: "Feb", Upload: 35, Draft: 15, Dihapus: 8 },
    { name: "Mar", Upload: 25, Draft: 20, Dihapus: 4 },
    { name: "Apr", Upload: 45, Draft: 18, Dihapus: 10 },
    { name: "May", Upload: 30, Draft: 25, Dihapus: 6 },
    { name: "Jun", Upload: 55, Draft: 30, Dihapus: 15 },
    { name: "Jul", Upload: 40, Draft: 20, Dihapus: 5 },
    { name: "Aug", Upload: 60, Draft: 35, Dihapus: 12 },
    { name: "Sep", Upload: 50, Draft: 25, Dihapus: 8 },
    { name: "Oct", Upload: 65, Draft: 40, Dihapus: 20 },
    { name: "Nov", Upload: 85, Draft: 30, Dihapus: 10 },
    { name: "Dec", Upload: 75, Draft: 45, Dihapus: 15 },
];

const weeklyData = [
    { name: "Sen", "Minggu Ini": 12, "Minggu Lalu": 8 },
    { name: "Sel", "Minggu Ini": 19, "Minggu Lalu": 15 },
    { name: "Rab", "Minggu Ini": 15, "Minggu Lalu": 11 },
    { name: "Kam", "Minggu Ini": 22, "Minggu Lalu": 18 },
    { name: "Jum", "Minggu Ini": 10, "Minggu Lalu": 14 },
    { name: "Sab", "Minggu Ini": 5, "Minggu Lalu": 7 },
    { name: "Min", "Minggu Ini": 8, "Minggu Lalu": 5 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
                <p className="font-semibold text-gray-800 mb-2">{label}</p>
                {payload.map((entry, index) => (
                    <div key={index} className="flex items-center gap-2 mb-1 text-sm">
                        <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-gray-600">{entry.name}:</span>
                        <span className="font-bold text-gray-900">{entry.value}</span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

export default function ArticleCharts() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 w-full">
            {/* Left Chart: Line Chart (Trend Artikel) */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-2">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-gray-800">Trend Artikel (Per Bulan)</h3>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-green-500"></span>
                            <span className="text-sm text-gray-600 font-medium">Upload</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                            <span className="text-sm text-gray-600 font-medium">Draft</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-400"></span>
                            <span className="text-sm text-gray-600 font-medium">Dihapus</span>
                        </div>
                    </div>
                </div>
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#9ca3af', fontSize: 12 }} 
                                dy={10}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#9ca3af', fontSize: 12 }}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#f3f4f6', strokeWidth: 2 }} />
                            <Line 
                                type="monotone" 
                                dataKey="Upload" 
                                stroke="#22c55e" 
                                strokeWidth={3} 
                                dot={false}
                                activeDot={{ r: 6, fill: '#22c55e', stroke: '#fff', strokeWidth: 2 }}
                            />
                            <Line 
                                type="monotone" 
                                dataKey="Draft" 
                                stroke="#facc15" 
                                strokeWidth={3} 
                                dot={false}
                                activeDot={{ r: 6, fill: '#facc15', stroke: '#fff', strokeWidth: 2 }}
                            />
                            <Line 
                                type="monotone" 
                                dataKey="Dihapus" 
                                stroke="#f87171" 
                                strokeWidth={3} 
                                dot={false}
                                activeDot={{ r: 6, fill: '#f87171', stroke: '#fff', strokeWidth: 2 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Right Chart: Bar Chart (Aktivitas Mingguan) */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-1">
                <div className="flex flex-col mb-6">
                    <h3 className="text-lg font-bold text-gray-800">Aktivitas Upload</h3>
                    <div className="flex gap-4 mt-2">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                            <span className="text-xs text-gray-500 font-medium">Minggu Ini</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-indigo-200"></span>
                            <span className="text-xs text-gray-500 font-medium">Minggu Lalu</span>
                        </div>
                    </div>
                </div>
                <div className="h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#9ca3af', fontSize: 11 }} 
                                dy={10}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#9ca3af', fontSize: 11 }}
                            />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f9fafb' }} />
                            <Bar dataKey="Minggu Ini" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={12} />
                            <Bar dataKey="Minggu Lalu" fill="#c7d2fe" radius={[4, 4, 0, 0]} barSize={12} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}