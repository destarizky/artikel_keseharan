import React from "react";
import { Link } from "@inertiajs/react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        layanan: [
            { label: "Artikel Kesehatan", href: "/artikel" },
            { label: "Konsultasi", href: "/kontak" },
            { label: "Tips Sehat", href: "/artikel" },
            { label: "Edukasi Nutrisi", href: "/artikel" },
        ],
        informasi: [
            { label: "Tentang Kami", href: "/tentang" },
            { label: "Tim Medis", href: "/tentang" },
            { label: "Karir", href: "/kontak" },
            { label: "Hubungi Kami", href: "/kontak" },
        ],
        legal: [
            { label: "Kebijakan Privasi", href: "#" },
            { label: "Syarat & Ketentuan", href: "#" },
            { label: "Disclaimer", href: "#" },
            { label: "FAQ", href: "#" },
        ],
    };

    const socialLinks = [
        {
            name: "Facebook",
            href: "#",
            icon: (
                <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            ),
        },
        {
            name: "Instagram",
            href: "#",
            icon: (
                <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
            ),
        },
        {
            name: "Twitter",
            href: "#",
            icon: (
                <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
            ),
        },
        {
            name: "YouTube",
            href: "#",
            icon: (
                <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            ),
        },
    ];

    return (
        <footer className="bg-[#003C56] border-t border-[#08A840]/20">
            {/* Top Contact Bar */}
            <div className="bg-[#002938] border-b border-white/10">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Contact Info */}
                        <div className="flex flex-col md:flex-row items-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-gray-300">
                                <svg
                                    className="w-4 h-4 text-[#08A840]"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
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
                                <span>Bangkalan, Jawa Timur</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                                <svg
                                    className="w-4 h-4 text-[#13C8D4]"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                    />
                                </svg>
                                <span>081357037313</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-300">
                                <svg
                                    className="w-4 h-4 text-yellow-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                                <span>edukasiarticle@gmail.com</span>
                            </div>
                        </div>

                        {/* Social Media Links */}
                        <div className="flex space-x-2">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="w-7 h-7 bg-white/10 rounded flex items-center justify-center text-gray-300 hover:text-white hover:bg-[#08A840] transition-all duration-300 group"
                                    aria-label={social.name}
                                >
                                    <div className="w-4 h-4 transform group-hover:scale-110 transition-transform duration-200">
                                        {social.icon}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-xl bg-green-100 overflow-hidden shadow-lg">
                                <img
                                    src="/storage/images/Ellipse 1.svg"
                                    alt="Edukasi Kesehatan Logo"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.style.display = "none";
                                        e.target.nextElementSibling.style.display =
                                            "block";
                                    }}
                                />
                                <svg
                                    className="w-6 h-6 text-green-600 hidden"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    style={{
                                        display: "none",
                                        margin: "auto",
                                        marginTop: "8px",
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
                            <span className="flex flex-col leading-tight">
                                <span className="text-lg font-bold text-white">
                                    Edukasi Kesehatan
                                </span>
                                <span className="text-xs text-[#13C8D4] font-medium">
                                    Artikel Edukasi Sehat
                                </span>
                            </span>
                        </Link>
                        <p className="text-gray-300 text-sm mb-6 leading-relaxed">
                            Platform edukasi kesehatan terpercaya yang
                            menyediakan artikel berkualitas dan informasi
                            kesehatan terkini untuk meningkatkan kualitas hidup
                            Anda.
                        </p>
                    </div>

                    {/* Layanan Links */}
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center">
                            <span className="w-2 h-2 bg-[#08A840] rounded-full mr-2"></span>
                            Layanan
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.layanan.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-[#08A840] text-sm transition-colors duration-200 flex items-center group"
                                    >
                                        <span className="w-1 h-1 bg-gray-500 rounded-full mr-2 group-hover:bg-[#08A840] transition-colors duration-200"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Informasi Links */}
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center">
                            <span className="w-2 h-2 bg-[#13C8D4] rounded-full mr-2"></span>
                            Informasi
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.informasi.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-[#13C8D4] text-sm transition-colors duration-200 flex items-center group"
                                    >
                                        <span className="w-1 h-1 bg-gray-500 rounded-full mr-2 group-hover:bg-[#13C8D4] transition-colors duration-200"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal & Contact */}
                    <div>
                        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6 flex items-center">
                            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                            Legal & Bantuan
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-green-400 text-sm transition-colors duration-200 flex items-center group"
                                    >
                                        <span className="w-1 h-1 bg-gray-500 rounded-full mr-2 group-hover:bg-green-400 transition-colors duration-200"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-white/10 bg-[#002938]">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex justify-center items-center">
                        <div className="text-sm text-gray-300 text-center">
                            © {currentYear} Edukasi Kesehatan. All rights
                            reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
