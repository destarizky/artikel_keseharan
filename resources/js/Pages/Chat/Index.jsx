import React, { useEffect, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function Chat() {
    const [threads, setThreads] = useState([]);
    const [activeId, setActiveId] = useState(null);
    const [messageText, setMessageText] = useState("");

    useEffect(() => {
        const stored = localStorage.getItem("eh_chat_threads");
        const parsed = stored ? JSON.parse(stored) : [];
        setThreads(parsed);
        if (parsed.length > 0) {
            setActiveId(parsed[0].id);
        }
    }, []);

    const activeThread = threads.find((t) => t.id === activeId);

    const persistThreads = (nextThreads) => {
        setThreads(nextThreads);
        localStorage.setItem("eh_chat_threads", JSON.stringify(nextThreads));
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!messageText.trim() || !activeThread) return;

        const now = new Date();
        const timeString = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        const nextThreads = threads.map((t) => {
            if (t.id !== activeThread.id) return t;
            return {
                ...t,
                status: "sent",
                messages: [
                    ...t.messages,
                    {
                        sender: "user",
                        text: messageText.trim(),
                        time: timeString,
                    },
                ],
            };
        });

        persistThreads(nextThreads);
        setMessageText("");
    };

    const formatStatus = (status) => {
        if (status === "replied") return "Dibalas";
        if (status === "read") return "Sudah Dibaca";
        return "Menunggu";
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Chat Pengguna - Edukasi Kesehatan" />
            <Navbar />

            {/* Hero */}
            <section className="pt-24 pb-10 bg-[#1e5a7a] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10">
                    <div className="absolute -top-12 -left-10 w-56 h-56 rounded-full border-4 border-white"></div>
                    <div className="absolute bottom-6 right-8 w-24 h-24 rounded-full border-2 border-white"></div>
                </div>
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col gap-3 items-center text-center">
                        <h1 className="text-3xl md:text-4xl font-bold text-white">
                            Chat{" "}
                            <span className="text-[#00d9a3]">Tanya Jawab</span>
                        </h1>
                        <p className="text-gray-200 max-w-2xl">
                            Lihat semua pertanyaan yang sudah Anda kirim dan
                            lanjutkan percakapan dengan admin.
                        </p>
                    </div>
                </div>
            </section>

            {/* Chat Layout */}
            <section className="py-10">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden grid lg:grid-cols-[340px,1fr] min-h-[520px]">
                        {/* Thread List */}
                        <aside className="order-2 lg:order-1 border-r border-gray-100 bg-[#f7fafc]">
                            <div className="p-5 border-b border-gray-100">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-gray-900">
                                        Riwayat Pertanyaan
                                    </h2>
                                    <Link
                                        href="/kontak"
                                        className="text-xs font-semibold text-[#1e5a7a] hover:text-[#00d9a3]"
                                    >
                                        Buat Baru
                                    </Link>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    Klik topik untuk melihat chat.
                                </p>
                            </div>

                            <div className="divide-y divide-gray-100">
                                {threads.length === 0 ? (
                                    <div className="p-6 text-sm text-gray-500">
                                        Belum ada pertanyaan. Silakan buat
                                        pertanyaan dari halaman Kontak.
                                    </div>
                                ) : (
                                    threads.map((thread) => (
                                        <button
                                            key={thread.id}
                                            onClick={() =>
                                                setActiveId(thread.id)
                                            }
                                            className={`w-full text-left p-4 hover:bg-white transition-colors ${
                                                activeId === thread.id
                                                    ? "bg-white"
                                                    : "bg-transparent"
                                            }`}
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <p className="text-sm font-semibold text-gray-900">
                                                    {thread.subject}
                                                </p>
                                                <span className="text-[11px] font-semibold text-[#1e5a7a] bg-[#e7f7f3] px-2 py-1 rounded-full">
                                                    {formatStatus(
                                                        thread.status,
                                                    )}
                                                </span>
                                            </div>
                                        </button>
                                    ))
                                )}
                            </div>
                        </aside>

                        {/* Chat Window */}
                        <div className="order-1 lg:order-2 flex flex-col">
                            {!activeThread ? (
                                <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
                                    Pilih topik untuk mulai chatting.
                                </div>
                            ) : (
                                <>
                                    <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">
                                                {activeThread.subject}
                                            </h3>
                                            <p className="text-xs text-gray-500 mt-1">
                                                {new Date(
                                                    activeThread.id,
                                                ).toLocaleDateString("id-ID", {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                })}
                                            </p>
                                        </div>
                                        <span className="text-xs font-semibold text-[#1e5a7a] bg-[#e7f7f3] px-3 py-1 rounded-full">
                                            {formatStatus(activeThread.status)}
                                        </span>
                                    </div>

                                    <div className="flex-1 p-6 bg-[#f9fbfd] overflow-y-auto space-y-6">
                                        {activeThread.messages.map(
                                            (msg, idx) => (
                                                <div
                                                    key={idx}
                                                    className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                                                >
                                                    <div
                                                        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                                                            msg.sender ===
                                                            "user"
                                                                ? "bg-[#1e5a7a] text-white rounded-br-sm"
                                                                : "bg-white text-gray-800 border border-gray-100 rounded-bl-sm"
                                                        }`}
                                                    >
                                                        <p className="leading-relaxed">
                                                            {msg.text}
                                                        </p>
                                                        <span
                                                            className={`block mt-2 text-[11px] ${msg.sender === "user" ? "text-white/70" : "text-gray-400"}`}
                                                        >
                                                            {msg.time}
                                                        </span>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>

                                    <div className="p-4 border-t border-gray-100 bg-white">
                                        <form
                                            onSubmit={handleSend}
                                            className="flex gap-3"
                                        >
                                            <input
                                                type="text"
                                                value={messageText}
                                                onChange={(e) =>
                                                    setMessageText(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Tulis pesan Anda..."
                                                className="flex-1 bg-gray-50 border border-transparent focus:bg-white focus:border-[#00d9a3] rounded-xl px-4 py-3 text-sm outline-none transition"
                                            />
                                            <button
                                                type="submit"
                                                className="px-4 py-3 rounded-xl bg-[#00d9a3] text-[#0f3f4f] font-semibold text-sm hover:bg-[#08c292] transition-colors"
                                            >
                                                Kirim
                                            </button>
                                        </form>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
