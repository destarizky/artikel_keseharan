import React, { useState } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function Kontak() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const now = new Date();
        const timeString = now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
        const dateString = now.toLocaleDateString();

        const newThread = {
            id: Date.now(),
            name: formData.name || "User",
            email: formData.email || "",
            subject: formData.subject || "Pertanyaan",
            status: "sent",
            createdAt: dateString,
            messages: [
                {
                    sender: "user",
                    text: formData.message || "",
                    time: timeString,
                },
            ],
        };

        const stored = localStorage.getItem("eh_chat_threads");
        const threads = stored ? JSON.parse(stored) : [];
        localStorage.setItem(
            "eh_chat_threads",
            JSON.stringify([newThread, ...threads]),
        );

        alert("Terima kasih! Pesan Anda akan segera kami proses.");
        window.location.href = "/chat";
    };

    return (
        <>
            <Head title="Kontak Kami - Edukasi Kesehatan" />
            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-16 bg-[#1e5a7a] relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
                    <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full border-4 border-white"></div>
                    <div className="absolute top-40 right-10 w-32 h-32 rounded-full border-2 border-white"></div>
                </div>
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Hubungi <span className="text-[#00d9a3]">Kami</span>
                        </h1>
                        <p className="text-lg text-gray-200 max-w-2xl mx-auto font-light">
                            Ada pertanyaan atau saran? Kami selalu siap membantu
                            Anda. Jangan ragu untuk mengirimkan pesan kepada tim
                            Edukasi Kesehatan.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info & Form Section */}
            <section className="py-16 bg-white relative -mt-6">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2 border border-gray-100">
                        {/* Contact Information */}
                        <div className="p-8 md:p-12 bg-[#1e5a7a] text-white">
                            <h2 className="text-3xl font-bold mb-8 text-white">
                                Informasi Kontak
                            </h2>

                            <div className="space-y-8">
                                {/* Email */}
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-[#2d6b8a] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#00d9a3] transition-colors duration-300">
                                        <svg
                                            className="w-6 h-6 text-white"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg text-[#00d9a3] mb-1">
                                            Email
                                        </h3>
                                        <p className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                                            info@edukasikesehatan.com
                                        </p>
                                        <p className="text-gray-300 hover:text-white transition-colors cursor-pointer">
                                            support@edukasikesehatan.com
                                        </p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-[#2d6b8a] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#00d9a3] transition-colors duration-300">
                                        <svg
                                            className="w-6 h-6 text-white"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg text-[#00d9a3] mb-1">
                                            Telepon
                                        </h3>
                                        <p className="text-gray-300">
                                            +62 21 1234 5678
                                        </p>
                                        <p className="text-gray-300">
                                            +62 812 3456 7890
                                        </p>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="flex items-start gap-4 group">
                                    <div className="w-12 h-12 bg-[#2d6b8a] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#00d9a3] transition-colors duration-300">
                                        <svg
                                            className="w-6 h-6 text-white"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg text-[#00d9a3] mb-1">
                                            Alamat
                                        </h3>
                                        <p className="text-gray-300">
                                            Jl. Kesehatan No. 123
                                            <br />
                                            Jakarta Selatan, DKI Jakarta 12345
                                            <br />
                                            Indonesia
                                        </p>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="flex items-start gap-4 pt-4 border-t border-[#2d6b8a]">
                                    <div className="w-full">
                                        <h3 className="font-semibold text-lg text-white mb-4">
                                            Ikuti Kami
                                        </h3>
                                        <div className="flex gap-4">
                                            <a
                                                href="#"
                                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#00d9a3] hover:text-[#1e5a7a] transition-all duration-300"
                                                aria-label="Facebook"
                                            >
                                                <svg
                                                    className="w-5 h-5"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </a>
                                            <a
                                                href="#"
                                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#00d9a3] hover:text-[#1e5a7a] transition-all duration-300"
                                                aria-label="Instagram"
                                            >
                                                <svg
                                                    className="w-5 h-5"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </a>
                                            <a
                                                href="#"
                                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-[#00d9a3] hover:text-[#1e5a7a] transition-all duration-300"
                                                aria-label="Twitter/X"
                                            >
                                                <svg
                                                    className="w-4 h-4"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="p-8 md:p-12 bg-white">
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                Kirim Pesan
                            </h2>
                            <p className="text-gray-500 mb-8">
                                Isi form di bawah ini dan kami akan membalas
                                secepatnya.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#08A840] focus:border-transparent"
                                        placeholder="Masukkan nama Anda"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#08A840] focus:border-transparent"
                                        placeholder="email@example.com"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Subjek
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#08A840] focus:border-transparent"
                                        placeholder="Topik pesan Anda"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="block text-sm font-medium text-gray-700 mb-2"
                                    >
                                        Pesan
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#08A840] focus:border-transparent resize-none"
                                        placeholder="Tulis pesan Anda di sini..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full px-6 py-4 bg-[#00d9a3] text-white rounded-xl font-semibold hover:bg-[#00c28f] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                                        />
                                    </svg>
                                    Kirim Pesan
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
