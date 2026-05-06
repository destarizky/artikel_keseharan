import React, { useState } from "react";
import { useForm, Head } from "@inertiajs/react";
import Sidebar from "../../Components/Dashboard/Sidebar";

export default function PesanPengguna({ user }) {
    const { post } = useForm();
    const [expandedMessage, setExpandedMessage] = useState(null);

    const handleLogout = (e) => {
        e.preventDefault();
        post("/logout");
    };

    const [messages, setMessages] = useState([
        {
            id: 1,
            name: "Budi Santoso",
            email: "budi.santoso@example.com",
            subject: "Pertanyaan seputar gizi anak",
            date: "2026-04-28",
            content:
                "Halo admin, saya ingin bertanya tentang artikel yang membahas gizi anak balita. Apakah ada rekomendasi makanan sehat yang mudah dibuat di rumah?",
            status: "unread",
            isDeleted: false,
            chatHistory: [
                {
                    sender: "user",
                    text: "Halo admin, saya ingin bertanya tentang artikel yang membahas gizi anak balita. Apakah ada rekomendasi makanan sehat yang mudah dibuat di rumah?",
                    time: "10:30 AM",
                },
            ],
        },
        {
            id: 2,
            name: "Siti Rahmawati",
            email: "siti.rahma@example.com",
            subject: "Kerjasama penulisan artikel",
            date: "2026-04-25",
            content:
                "Selamat pagi, saya seorang tenaga kesehatan dan tertarik untuk ikut berkontribusi menulis di portal ini. Bagaimana prosedurnya ya?",
            status: "read",
            isDeleted: false,
            chatHistory: [
                {
                    sender: "user",
                    text: "Selamat pagi, saya seorang tenaga kesehatan dan tertarik untuk ikut berkontribusi menulis di portal ini. Bagaimana prosedurnya ya?",
                    time: "08:15 AM",
                },
            ],
        },
        {
            id: 3,
            name: "Ahmad Fauzi",
            email: "fauzi.ahmad@mail.com",
            subject: "Error pada halaman Kalkulator BMI",
            date: "2026-04-22",
            content:
                "Halo, saya menemukan error saat mencoba menggunakan kalkulator BMI pagi ini. Tombol hitungnya tidak merespon saat diklik.",
            status: "read",
            isDeleted: false,
            chatHistory: [
                {
                    sender: "user",
                    text: "Halo, saya menemukan error saat mencoba menggunakan kalkulator BMI pagi ini. Tombol hitungnya tidak merespon saat diklik.",
                    time: "09:45 AM",
                },
            ],
        },
        {
            id: 4,
            name: "Dewi Lestari",
            email: "dewi.les@domain.com",
            subject: "Saran topik artikel",
            date: "2026-04-20",
            content:
                "Mohon diperbanyak artikel tentang kesehatan mental di lingkungan kerja karena topik ini sangat relevan saat ini. Terima kasih.",
            status: "replied",
            isDeleted: false,
            chatHistory: [
                {
                    sender: "user",
                    text: "Mohon diperbanyak artikel tentang kesehatan mental di lingkungan kerja karena topik ini sangat relevan saat ini. Terima kasih.",
                    time: "14:20 PM",
                },
                {
                    sender: "admin",
                    text: "Terima kasih atas saran Anda, Ibu Dewi. Kami akan sampaikan ke tim redaksi untuk segera menyiapkan materi yang sesuai.",
                    time: "15:00 PM",
                },
            ],
        },
    ]);

    const [activeChatId, setActiveChatId] = useState(null);
    const [replyText, setReplyText] = useState("");

    const activeChat = messages.find((m) => m.id === activeChatId);
    const visibleMessages = messages.filter((m) => !m.isDeleted);

    const handleStatusChange = (id, newStatus) => {
        setMessages(
            messages.map((m) =>
                m.id === id ? { ...m, status: newStatus } : m,
            ),
        );
    };

    const handleDelete = (id, e) => {
        if (e) e.stopPropagation();
        setMessages(
            messages.map((m) => (m.id === id ? { ...m, isDeleted: true } : m)),
        );
        if (activeChatId === id) setActiveChatId(null);
    };

    const openChat = (id) => {
        const msg = messages.find((m) => m.id === id);
        if (msg && msg.status === "unread") {
            handleStatusChange(id, "read");
        }
        setActiveChatId(id);
    };

    const closeChat = () => {
        setActiveChatId(null);
        setReplyText("");
    };

    const handleSendReply = (e) => {
        e.preventDefault();
        if (!replyText.trim()) return;

        const now = new Date();
        const timeString = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        setMessages(
            messages.map((m) => {
                if (m.id === activeChatId) {
                    return {
                        ...m,
                        status: "replied",
                        chatHistory: [
                            ...m.chatHistory,
                            {
                                sender: "admin",
                                text: replyText,
                                time: timeString,
                            },
                        ],
                    };
                }
                return m;
            }),
        );
        setReplyText("");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Head title="Pesan Pengguna - Dashboard" />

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
                                            Pesan Pengguna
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
                                    placeholder="Search messages..."
                                />
                            </div>
                        </div>

                        {/* Right: Actions & User */}
                        <div className="flex items-center space-x-1 sm:space-x-3">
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
                    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 h-full flex flex-col">
                        {!activeChatId ? (
                            /* --- LIST VIEW --- */
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">
                                        Pesan Pengguna
                                    </h2>

                                    <div className="flex space-x-2">
                                        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center shadow-sm">
                                            <svg
                                                className="w-4 h-4 mr-2"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                                ></path>
                                            </svg>
                                            Filter
                                        </button>
                                        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center shadow-sm">
                                            <svg
                                                className="w-4 h-4 mr-2"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
                                                ></path>
                                            </svg>
                                            Urutkan
                                        </button>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="flex flex-col">
                                        {visibleMessages.length === 0 ? (
                                            <div className="p-8 text-center text-gray-500">
                                                Tidak ada pesan.
                                            </div>
                                        ) : (
                                            visibleMessages.map((message) => (
                                                <div
                                                    key={message.id}
                                                    className={`border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-all cursor-pointer relative group
                                                    ${message.status === "unread" ? "bg-green-50/20" : ""}`}
                                                    onClick={() =>
                                                        openChat(message.id)
                                                    }
                                                >
                                                    {message.status ===
                                                        "unread" && (
                                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
                                                    )}
                                                    <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                        <div className="flex items-start space-x-4">
                                                            {/* Avatar */}
                                                            <div
                                                                className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-sm
                                                            ${message.status === "unread" ? "bg-green-500" : "bg-gray-400"}
                                                        `}
                                                            >
                                                                {message.name.charAt(
                                                                    0,
                                                                )}
                                                            </div>
                                                            {/* Info Text */}
                                                            <div className="flex flex-col justify-center">
                                                                <div className="flex items-center space-x-2 mb-1">
                                                                    <h3
                                                                        className={`text-[15px] ${message.status === "unread" ? "font-bold text-gray-900" : "font-semibold text-gray-800"}`}
                                                                    >
                                                                        {
                                                                            message.name
                                                                        }
                                                                    </h3>
                                                                    <span className="text-xs text-gray-400 block sm:hidden">
                                                                        •{" "}
                                                                        {
                                                                            message.date
                                                                        }
                                                                    </span>
                                                                </div>
                                                                {/* Topic */}
                                                                <div className="mb-1 flex items-center space-x-2">
                                                                    <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                                                                        Topik:{" "}
                                                                        {
                                                                            message.subject
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <p className="text-sm text-gray-500 line-clamp-1 max-w-lg mt-1">
                                                                    {
                                                                        message.content
                                                                    }
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pl-16 sm:pl-0">
                                                            <div className="text-xs text-gray-400 hidden sm:block mb-2">
                                                                {message.date}
                                                            </div>
                                                            <div className="flex items-center space-x-2">
                                                                {message.status ===
                                                                    "unread" && (
                                                                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                                                                        Belum
                                                                        Dibaca
                                                                    </span>
                                                                )}
                                                                {message.status ===
                                                                    "read" && (
                                                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                                                                        Sudah
                                                                        Dibaca
                                                                    </span>
                                                                )}
                                                                {message.status ===
                                                                    "replied" && (
                                                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full border border-blue-200">
                                                                        Dibalas
                                                                    </span>
                                                                )}

                                                                {/* Quick action: Delete (visible on hover) */}
                                                                <button
                                                                    onClick={(
                                                                        e,
                                                                    ) =>
                                                                        handleDelete(
                                                                            message.id,
                                                                            e,
                                                                        )
                                                                    }
                                                                    className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                                                                    title="Hapus"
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
                                                                            strokeWidth="2"
                                                                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                                        ></path>
                                                                    </svg>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>

                                {/* Pagination */}
                                <div className="flex items-center justify-between mt-6 pb-6">
                                    <span className="text-sm text-gray-600">
                                        Menampilkan 1 hingga{" "}
                                        {visibleMessages.length} dari{" "}
                                        {visibleMessages.length} pesan
                                    </span>
                                    <div className="flex space-x-1">
                                        <button
                                            className="px-3 py-1 border border-gray-300 rounded text-gray-500 hover:bg-gray-50 disabled:opacity-50 transition"
                                            disabled
                                        >
                                            Sebelumnya
                                        </button>
                                        <button className="px-3 py-1 bg-green-600 text-white rounded font-medium shadow-sm transition hover:bg-green-700">
                                            1
                                        </button>
                                        <button
                                            className="px-3 py-1 border border-gray-300 rounded text-gray-500 hover:bg-gray-50 disabled:opacity-50 transition"
                                            disabled
                                        >
                                            Selanjutnya
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            /* --- CHAT VIEW --- */
                            <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-full">
                                {/* Chat Header */}
                                <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10 sticky top-0">
                                    <div className="flex items-center space-x-4">
                                        <button
                                            onClick={closeChat}
                                            className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
                                            title="Kembali ke Daftar Pesan"
                                        >
                                            <svg
                                                className="w-5 h-5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                                ></path>
                                            </svg>
                                        </button>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold shadow-sm">
                                                {activeChat.name.charAt(0)}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-[15px]">
                                                    {activeChat.name}
                                                </h3>
                                                <div className="flex items-center text-xs text-gray-500 space-x-1">
                                                    <span>
                                                        {activeChat.email}
                                                    </span>
                                                    <span>•</span>
                                                    <span className="truncate max-w-[150px] sm:max-w-xs">
                                                        {activeChat.subject}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() =>
                                                handleDelete(activeChat.id)
                                            }
                                            className="px-3 py-1.5 text-sm text-red-600 font-medium hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100 flex items-center"
                                        >
                                            <svg
                                                className="w-4 h-4 mr-1.5"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                ></path>
                                            </svg>
                                            Hapus
                                        </button>
                                    </div>
                                </div>

                                {/* Chat Body */}
                                <div className="flex-1 p-6 overflow-y-auto bg-[#F9FAFB] space-y-6">
                                    <div className="text-center">
                                        <span className="bg-gray-200 text-gray-600 text-xs font-medium px-3 py-1 rounded-full">
                                            {activeChat.date}
                                        </span>
                                    </div>

                                    {activeChat.chatHistory.map(
                                        (chat, index) => (
                                            <div
                                                key={index}
                                                className={`flex ${chat.sender === "user" ? "justify-start" : "justify-end"}`}
                                            >
                                                <div
                                                    className={`flex flex-col space-y-1 max-w-[75%] sm:max-w-[60%] ${chat.sender === "admin" ? "items-end" : "items-start"}`}
                                                >
                                                    <div className="flex items-end space-x-2">
                                                        {chat.sender ===
                                                            "user" && (
                                                            <div className="w-6 h-6 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold">
                                                                {activeChat.name.charAt(
                                                                    0,
                                                                )}
                                                            </div>
                                                        )}
                                                        <div
                                                            className={`px-4 py-3 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                                                                chat.sender ===
                                                                "user"
                                                                    ? "bg-white text-gray-800 rounded-bl-sm border border-gray-100"
                                                                    : "bg-green-600 text-white rounded-br-sm"
                                                            }`}
                                                        >
                                                            {chat.text}
                                                        </div>
                                                    </div>
                                                    <span className="text-[11px] text-gray-400 font-medium px-8">
                                                        {chat.time}
                                                    </span>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>

                                {/* Chat Input */}
                                <div className="p-4 bg-white border-t border-gray-100">
                                    <form
                                        onSubmit={handleSendReply}
                                        className="flex relative"
                                    >
                                        <textarea
                                            value={replyText}
                                            onChange={(e) =>
                                                setReplyText(e.target.value)
                                            }
                                            placeholder="Tulis balasan pesan..."
                                            className="w-full bg-gray-50 border-transparent focus:bg-white border focus:border-green-400 focus:ring-0 rounded-xl pl-4 pr-14 py-3 text-[15px] text-gray-800 resize-none outline-none shadow-sm transition-all"
                                            rows="1"
                                            style={{
                                                minHeight: "52px",
                                                maxHeight: "120px",
                                            }}
                                            onKeyDown={(e) => {
                                                if (
                                                    e.key === "Enter" &&
                                                    !e.shiftKey
                                                ) {
                                                    e.preventDefault();
                                                    handleSendReply(e);
                                                }
                                            }}
                                        />
                                        <button
                                            type="submit"
                                            disabled={!replyText.trim()}
                                            className="absolute right-2 bottom-2 p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:hover:bg-green-600 transition-colors shadow-sm"
                                        >
                                            <svg
                                                className="w-5 h-5 translate-x-[-1px] translate-y-[1px]"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                style={{
                                                    transform: "rotate(45deg)",
                                                }}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M12 19V6m0 0l-8 8m8-8l8 8"
                                                ></path>
                                            </svg>
                                        </button>
                                    </form>
                                    <div className="mt-2 text-xs text-gray-400 flex justify-end px-1">
                                        Tekan Enter untuk mengirim, Shift +
                                        Enter untuk garis baru
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
