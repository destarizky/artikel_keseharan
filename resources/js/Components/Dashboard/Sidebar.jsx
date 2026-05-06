import React from "react";
import { Link, usePage } from "@inertiajs/react";

export default function Sidebar() {
    const { url } = usePage();

    return (
        <aside className="w-64 bg-white border-r border-gray-200 h-full hidden md:block">
            <div className="p-4">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider text-center mb-4">
                    Menu Dashboard
                </h2>
                <nav className="flex flex-col gap-2">
                    <Link
                        href="/dashboard"
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                            url === "/dashboard" || url === "/dashboard/"
                                ? "text-green-600 bg-green-50"
                                : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                        }`}
                    >
                        Ringkasan
                    </Link>
                    <Link
                        href="/dashboard/artikel"
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                            url.startsWith("/dashboard/artikel")
                                ? "text-green-600 bg-green-50"
                                : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                        }`}
                    >
                        Kelola Artikel
                    </Link>
                    <Link
                        href="/dashboard/pesan"
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                            url.startsWith("/dashboard/pesan")
                                ? "text-green-600 bg-green-50"
                                : "text-gray-700 hover:text-green-600 hover:bg-gray-50"
                        }`}
                    >
                        Pesan Pengguna
                    </Link>
                    <Link
                        href="#"
                        className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-green-600 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                        Pengaturan
                    </Link>
                </nav>
            </div>
        </aside>
    );
}
