import React, { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";

const NavItem = ({ href, label, current, customColor, onClick }) => {
    // Define specific colors for different pages
    const getColors = () => {
        if (label === "TENTANG") {
            return {
                active: "text-[#08A840]",
                inactive: "text-gray-900",
                hover: "hover:text-[#08A840]",
            };
        } else if (label === "ARTIKEL") {
            return {
                active: "text-[#13C8D4]",
                inactive: "text-gray-900",
                hover: "hover:text-[#13C8D4]",
            };
        } else if (label === "TUJUAN KAMI") {
            return {
                active: "text-[#4ADE80]",
                inactive: "text-gray-900",
                hover: "hover:text-[#4ADE80]",
            };
        } else {
            // Default colors for HOME, KONTAK, etc.
            return {
                active: "text-green-600",
                inactive: "text-gray-900",
                hover: "hover:text-green-600",
            };
        }
    };

    const colors = getColors();

    // If it has an onClick handler (for scroll links), use a button
    if (onClick) {
        return (
            <button
                onClick={onClick}
                className={[
                    "px-3 py-2 text-sm font-semibold transition-colors duration-200",
                    current
                        ? colors.active
                        : `${colors.inactive} ${colors.hover}`,
                ].join(" ")}
            >
                {label}
            </button>
        );
    }

    return (
        <Link
            href={href}
            className={[
                "px-3 py-2 text-sm font-semibold transition-colors duration-200",
                current ? colors.active : `${colors.inactive} ${colors.hover}`,
            ].join(" ")}
        >
            {label}
        </Link>
    );
};

export default function Navbar() {
    const { url, props } = usePage();
    const [localUser, setLocalUser] = useState(null);
    const authUser = props?.auth?.user || props?.user || localUser;
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const storedName = localStorage.getItem("eh_user_name");
        if (storedName) {
            setLocalUser({ name: storedName });
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("eh_user_name");
        setLocalUser(null);
        setUserMenuOpen(false);
        window.location.href = "/";
    };

    const nav = [
        { href: "/", label: "HOME", current: url === "/" },
        {
            href: "/tentang",
            label: "TENTANG",
            current: url.startsWith("/tentang"),
        },
        {
            href: "/artikel",
            label: "ARTIKEL",
            current: url.startsWith("/artikel"),
        },
        {
            href: "/kontak",
            label: "KONTAK",
            current: url.startsWith("/kontak"),
        },
    ];

    return (
        <nav
            className={[
                "bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50",
                scrolled ? "shadow-sm" : "shadow-none",
            ].join(" ")}
        >
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 flex items-center justify-between">
                    {/* LEFT: Logo + brand */}
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-green-100 overflow-hidden">
                            {/* Replace with your logo image */}
                            <img
                                src="/storage/images/Ellipse 1.svg"
                                alt="Edukasi Kesehatan Logo"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    // Fallback to SVG if image fails to load
                                    e.target.style.display = "none";
                                    e.target.nextElementSibling.style.display =
                                        "block";
                                }}
                            />
                            {/* Fallback SVG (hidden by default) */}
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
                        <span className="flex flex-col leading-tight">
                            <span className="text-base font-semibold text-[#08A840]">
                                Edukasi Kesehatan
                            </span>
                            <span className="text-[11px] text-[#13C8D4]">
                                Artikel Edukasi Sehat
                            </span>
                        </span>
                    </Link>

                    {/* CENTER/RIGHT: Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {nav.map((n) => (
                            <NavItem key={n.href} {...n} />
                        ))}
                    </div>

                    {/* RIGHT: Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {authUser ? (
                            <>
                                <Link
                                    href="/chat"
                                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-semibold text-white bg-[#13C8D4] hover:bg-[#0fb3c1] transition-colors shadow-sm"
                                    title="Chat dengan Admin"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M8 10h8M8 14h5m-9 6l3-3h8a4 4 0 004-4V7a4 4 0 00-4-4H7a4 4 0 00-4 4v10a4 4 0 004 4h1"
                                        />
                                    </svg>
                                    Chat
                                </Link>
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setUserMenuOpen((prev) => !prev)
                                        }
                                        className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 bg-white shadow-sm hover:bg-gray-50 transition-colors"
                                        title="Buka menu pengguna"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold">
                                            {authUser?.name?.[0]?.toUpperCase() ||
                                                "U"}
                                        </div>
                                        <span className="text-sm font-semibold text-gray-800">
                                            {authUser?.name || "User"}
                                        </span>
                                        <svg
                                            className="w-4 h-4 text-gray-400"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </button>

                                    {userMenuOpen && (
                                        <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-50">
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="w-full text-left px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold bg-green-500 hover:bg-green-600 text-white transition-colors"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                                        />
                                    </svg>
                                    MASUK
                                </Link>
                                <Link
                                    href="/login?page=register"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold border border-green-500 text-green-600 hover:bg-green-50 transition-colors"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                                        />
                                    </svg>
                                    DAFTAR
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setOpen((v) => !v)}
                        className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
                        aria-expanded={open}
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                        >
                            {open ? (
                                <path
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden border-t border-gray-200">
                    <div className="px-4 py-3 space-y-1">
                        {nav.map((n) => {
                            // Define colors for mobile menu items
                            const getMobileColors = (label, current) => {
                                if (label === "TENTANG") {
                                    return current
                                        ? "text-[#08A840] bg-green-50"
                                        : "text-gray-900 hover:text-[#08A840] hover:bg-gray-50";
                                } else if (label === "ARTIKEL") {
                                    return current
                                        ? "text-[#13C8D4] bg-green-50"
                                        : "text-gray-900 hover:text-[#13C8D4] hover:bg-gray-50";
                                } else {
                                    return current
                                        ? "text-green-600 bg-green-50"
                                        : "text-gray-900 hover:text-green-600 hover:bg-gray-50";
                                }
                            };

                            return (
                                <Link
                                    key={n.href}
                                    href={n.href}
                                    className={[
                                        "block px-2 py-2 text-sm font-semibold rounded-md",
                                        getMobileColors(n.label, n.current),
                                    ].join(" ")}
                                    onClick={() => setOpen(false)}
                                >
                                    {n.label}
                                </Link>
                            );
                        })}
                        <div className="pt-3 flex flex-col gap-2">
                            {authUser ? (
                                <>
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-200 bg-white shadow-sm">
                                        <div className="w-9 h-9 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold">
                                            {authUser?.name?.[0]?.toUpperCase() ||
                                                "U"}
                                        </div>
                                        <span className="text-sm font-semibold text-gray-800">
                                            {authUser?.name || "User"}
                                        </span>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOpen(false);
                                            handleLogout();
                                        }}
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-semibold text-red-600 border border-red-200 hover:bg-red-50"
                                    >
                                        Logout
                                    </button>
                                    <Link
                                        href="/chat"
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-[#13C8D4] hover:bg-[#0fb3c1]"
                                        onClick={() => setOpen(false)}
                                    >
                                        <svg
                                            className="w-4 h-4"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M8 10h8M8 14h5m-9 6l3-3h8a4 4 0 004-4V7a4 4 0 00-4-4H7a4 4 0 00-4 4v10a4 4 0 004 4h1"
                                            />
                                        </svg>
                                        Chat Admin
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-semibold bg-green-500 hover:bg-green-600 text-white"
                                        onClick={() => setOpen(false)}
                                    >
                                        MASUK
                                    </Link>
                                    <Link
                                        href="/login?page=register"
                                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-semibold border border-green-500 text-green-600 hover:bg-green-50"
                                        onClick={() => setOpen(false)}
                                    >
                                        DAFTAR
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
