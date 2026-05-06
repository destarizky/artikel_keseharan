import React from "react";
import { useForm } from "@inertiajs/react";
import Sidebar from "../Components/Dashboard/Sidebar";
import StatCard from "../Components/Dashboard/StatCard";
import OverviewChart from "../Components/Dashboard/OverviewChart";
import ArticleChart from "../Components/Dashboard/ArticleChart";
import RecentArticles from "../Components/Dashboard/RecentArticles";

export default function Dashboard({ user }) {
    const { post } = useForm();

    const handleLogout = (e) => {
        e.preventDefault();
        post("/logout");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-white shadow relative z-10 w-full">
                <div className="mx-auto px-4 sm:px-6 lg:px-8 w-full border-b border-gray-100">
                    <div className="flex justify-between items-center py-4">
                        {/* Left: Branding & Breadcrumbs */}
                        <div className="flex items-center space-x-4">
                            <div className="hidden sm:block w-10 h-10 rounded-lg bg-green-100 overflow-hidden shrink-0">
                                <img
                                    src="/storage/images/Ellipse 1.svg"
                                    alt="Edukasi Kesehatan Logo"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.style.display = "none";
                                        if (e.target.nextElementSibling) {
                                            e.target.nextElementSibling.style.display =
                                                "block";
                                        }
                                    }}
                                />
                                {/* Fallback SVG */}
                                <svg
                                    className="w-5 h-5 text-green-600 hidden"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    style={{
                                        display: "none",
                                        margin: "auto",
                                        marginTop: "6px",
                                    }}
                                >
                                    <path
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                    />
                                </svg>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <h1 className="text-xl font-bold text-gray-800 tracking-tight">
                                    Edukasi Kesehatan Dashboard
                                </h1>
                                <nav className="text-xs text-gray-500 font-medium">
                                    <div className="flex items-center space-x-1">
                                        <svg
                                            className="w-3 h-3"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                                            />
                                        </svg>
                                        <span>/</span>
                                        <span className="text-gray-600">
                                            Dashboard
                                        </span>
                                        <span>/</span>
                                        <span className="text-teal-600">
                                            Edukasi
                                        </span>
                                    </div>
                                </nav>
                            </div>
                        </div>

                        {/* Center: Search Bar */}
                        <div className="flex-1 max-w-md mx-8 hidden lg:block">
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg
                                        className="h-4 w-4 text-gray-400"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    className="bg-gray-50 border border-transparent text-gray-900 border-none text-sm rounded-full focus:ring-teal-500 focus:border-teal-500 block w-full pl-10 p-2.5 outline-none transition-all placeholder-gray-400"
                                    placeholder="Search here..."
                                />
                            </div>
                        </div>

                        {/* Right: Actions & User */}
                        <div className="flex items-center space-x-1 sm:space-x-3">
                            {/* Action Icons */}
                            <div className="hidden sm:flex items-center space-x-2 me-4">
                                <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition relative">
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                                        />
                                    </svg>
                                    <span className="absolute top-1 right-2 w-2 h-2 bg-blue-500 border border-white rounded-full"></span>
                                </button>
                            </div>

                            {/* User Dropdown */}
                            <div className="flex items-center space-x-3 sm:border-l border-gray-200 sm:pl-4">
                                <div className="w-9 h-9 rounded-full bg-orange-100 overflow-hidden border border-orange-200 flex items-center justify-center relative">
                                    {user?.avatar ? (
                                        <img
                                            src={user.avatar}
                                            alt={user?.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-orange-700 font-bold text-sm">
                                            {user?.name?.[0]?.toUpperCase() ||
                                                "A"}
                                        </span>
                                    )}
                                </div>
                                <div
                                    className="hidden sm:flex flex-col cursor-pointer hover:bg-gray-50 rounded px-1 transition-colors relative group"
                                    onClick={handleLogout}
                                    title="Click to Logout"
                                >
                                    <span className="text-sm font-semibold text-gray-800 leading-none mb-1">
                                        {user?.name || "Admin"}
                                    </span>
                                    <span className="text-xs text-gray-500 leading-none flex items-center">
                                        admin
                                        <svg
                                            className="w-3 h-3 ml-1 text-gray-400 group-hover:text-red-500"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Layout containing Sidebar and Content */}
            <div className="flex h-[calc(100vh-88px)]">
                {/* Sidebar Component */}
                <Sidebar />

                {/* Content */}
                <main className="flex-1 overflow-y-auto bg-gray-50/50">
                    <div className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
                        <div className="px-4 sm:px-0">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">
                                Ringkasan Data
                            </h2>

                            {/* Section 1: Statistical Charts */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                                <OverviewChart />
                                <ArticleChart />
                            </div>

                            {/* Section 2: Stat Cards (Dashboard Content) */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                                <StatCard
                                    title="Total Pengguna"
                                    value="1,240"
                                    bgColor="bg-teal-100"
                                    textColor="text-teal-600"
                                    chartColor="#0f766e"
                                    compareText="Compared to Jan 2024"
                                    icon={
                                        <svg
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                                            />
                                        </svg>
                                    }
                                />
                                <StatCard
                                    title="Total Artikel"
                                    value="84"
                                    bgColor="bg-indigo-100"
                                    textColor="text-indigo-600"
                                    chartColor="#4338ca"
                                    compareText="Compared to Aug 2024"
                                    icon={
                                        <svg
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                                            />
                                        </svg>
                                    }
                                />
                                <StatCard
                                    title="Pesan Baru"
                                    value="12"
                                    bgColor="bg-orange-100"
                                    textColor="text-orange-600"
                                    chartColor="#c2410c"
                                    compareText="Compared to may 2024"
                                    icon={
                                        <svg
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                            />
                                        </svg>
                                    }
                                />
                                <StatCard
                                    title="Pengunjung Bulan Ini"
                                    value="12K"
                                    bgColor="bg-pink-100"
                                    textColor="text-pink-600"
                                    chartColor="#be185d"
                                    compareText="Compared to july 2024"
                                    icon={
                                        <svg
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                                            />
                                        </svg>
                                    }
                                />
                            </div>

                            {/* Section 3: Recent Articles (Below Content) */}
                            <div className="grid grid-cols-1 gap-6">
                                {/* Table Section */}
                                <div className="col-span-1">
                                    <RecentArticles />
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
