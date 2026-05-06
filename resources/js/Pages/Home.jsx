import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const heroImages = [
    "/storage/images/backgroundherosection.jpg",
    "/storage/images/backgroundherosection2.jpg",
    "/storage/images/backgroundherosection3.jpg",
];

export default function Home() {
    const [current, setCurrent] = useState(0);
    const [currentArticle, setCurrentArticle] = useState(0);
    const [isVisible, setIsVisible] = useState({
        hero: false,
        services: false,
        about: false,
        faq: false,
        contact: false,
    });

    const [openFAQ, setOpenFAQ] = useState(null);
    const [hoveredFAQ, setHoveredFAQ] = useState(null);

    // Toggle FAQ function
    const toggleFAQ = (id) => {
        setOpenFAQ(openFAQ === id ? null : id);
    };

    // Function to handle smooth scroll to section
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const navbarHeight = 64; // Height of fixed navbar (h-16 = 4rem = 64px)
            const elementPosition =
                element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navbarHeight;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });
        }
    };

    useEffect(() => {
        // Hero section animation
        const heroTimer = setTimeout(() => {
            setIsVisible((prev) => ({ ...prev, hero: true }));
        }, 200);

        // Services section animation
        const servicesTimer = setTimeout(() => {
            setIsVisible((prev) => ({ ...prev, services: true }));
        }, 800);

        // About section animation
        const aboutTimer = setTimeout(() => {
            setIsVisible((prev) => ({ ...prev, about: true }));
        }, 1400);

        // Contact section animation (now first)
        const contactTimer = setTimeout(() => {
            setIsVisible((prev) => ({ ...prev, contact: true }));
        }, 2000);

        // FAQ section animation (now second)
        const faqTimer = setTimeout(() => {
            setIsVisible((prev) => ({ ...prev, faq: true }));
        }, 2600);

        return () => {
            clearTimeout(heroTimer);
            clearTimeout(servicesTimer);
            clearTimeout(aboutTimer);
            clearTimeout(faqTimer);
            clearTimeout(contactTimer);
        };
    }, []);

    // Auto-slide effect for hero images
    useEffect(() => {
        const slideTimer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % heroImages.length);
        }, 4000); // Change image every 4 seconds

        return () => clearInterval(slideTimer);
    }, []);

    // Articles data
    const articles = [
        {
            id: 1,
            image: "/storage/images/berita1.jpg",
            fallbackImage: "/storage/images/backgroundherosection.jpg",
            alt: "Jangan Sepelekan! 10 Penyebab Campak yang sering terabaikan",
            title: "Jangan Sepelekan! 10 Penyebab Campak yang sering terabaikan",
            date: "28 September 2025",
            author: "Edukasi Kesehatan",
            logo: "/storage/icon/IconLogo.png",
        },
        {
            id: 2,
            image: "/storage/images/berita2.jpg",
            fallbackImage: "/storage/images/backgroundherosection2.jpg",
            alt: "Cara Merawat Ginjal agar sehat",
            title: "8 Cara Merawat Ginjal agar sehat dan cegah penyakit Ginjal",
            date: "27 September 2025",
            author: "Edukasi Kesehatan",
            logo: "/storage/icon/IconLogo.png",
        },
        {
            id: 3,
            image: "/storage/images/berita3.jpg",
            fallbackImage: "/storage/images/backgroundherosection3.jpg",
            alt: "Tips Mencegah Diabetes Melitus",
            title: "Tips Mencegah Diabetes Melitus untuk Hidup yang Lebih Sehat",
            date: "26 September 2025",
            author: "Edukasi Kesehatan",
            logo: "/storage/icon/IconLogo.png",
        },
        {
            id: 4,
            image: "/storage/images/berita4.jpg",
            fallbackImage: "/storage/images/backgroundherosection.jpg",
            alt: "Tips dan Nutrisi Penting untuk Tulang Kuat",
            title: "Tips dan Nutrisi Penting untuk Tulang Kuat dan Sehat",
            date: "25 September 2025",
            author: "Edukasi Kesehatan",
            logo: "/storage/icon/IconLogo.png",
        },
        {
            id: 5,
            image: "/storage/images/berita3.jpg",
            fallbackImage: "/storage/images/backgroundherosection2.jpg",
            alt: "Manfaat Olahraga untuk Kesehatan Jantung",
            title: "Manfaat Olahraga untuk Kesehatan Jantung dan Kardiovaskular",
            date: "24 September 2025",
            author: "Edukasi Kesehatan",
            logo: "/storage/icon/IconLogo.png",
        },
    ];

    // FAQ data
    const faqData = [
        {
            id: 1,
            question:
                "Apa manfaat utama dari membaca artikel di website Edukasi Kesehatan?",
            answer: "Website ini membantu kamu memahami informasi kesehatan dengan cepat dan praktis. Setiap artikel dirancang singkat tapi padat, berisi tips, pencegahan, dan fakta ilmiah yang bisa langsung kamu terapkan dalam kehidupan sehari-hari.",
        },
        {
            id: 2,
            question:
                "Bagaimana cara saya menggunakan pertanyaan atau konsultasi kesehatan?",
            answer: "Kamu bisa menuju ke halaman Konsultasi Sehat dan mengisi formulir pertanyaan. Tim kami akan memberikan tanggapan berbasis edukasi untuk membantu kamu memahami masalah kesehatan secara lebih jelas.",
        },
        {
            id: 3,
            question:
                "Apakah informasi di website ini aman dan bisa dipercaya?",
            answer: "Ya. Semua artikel kami disusun berdasarkan sumber medis terpercaya, seperti Kementerian Kesehatan RI, WHO, dan jurnal ilmiah internasional. Setiap tulisan sudah melalui proses penyuntingan agar tetap akurasi dan netralitas informasinya terjaga.",
        },
        {
            id: 4,
            question:
                "Apa keuntungan jika saya membuat akun di website Edukasi Kesehatan?",
            answer: "Dengan akun, kamu bisa: a. Menyimpan artikel favorit (Bookmark), b. Mendapatkan rekomendasi artikel sesuai minat, c. Menerima notifikasi update kesehatan terbaru. Fitur ini membuat pengalaman membaca kamu lebih personal dan efisien.",
        },
        {
            id: 5,
            question:
                "Apakah saya bisa mengakses Edukasi Kesehatan lewat ponsel?",
            answer: "Tentu! Website ini dirancang 100% responsif dan dapat diakses dengan lancar melalui smartphone, tablet, maupun komputer. Kamu bisa membaca artikel kapan saja dan di mana saja tanpa batasan.",
        },
        {
            id: 6,
            question:
                "Apakah saya bisa menggunakan informasi dari website ini untuk mengatasi penyakit?",
            answer: "Tidak disarankan. Informasi di sini bersifat edukatif, bukan untuk diagnosis atau pengobatan langsung. Jika kamu memiliki keluhan medis serius, segera konsultasikan dengan dokter atau tenaga kesehatan profesional.",
        },
    ];

    return (
        <div>
            <Navbar />
            <main className="pt-16">
                {/* Hero Section with Teal Background */}
                <div className="bg-[#003C56] min-h-screen flex items-center justify-center">
                    <div
                        className={`relative w-full max-w-6xl mx-auto rounded-lg overflow-hidden shadow-lg h-[410px] md:h-[480px] transition-all duration-1000 ease-out ${
                            isVisible.hero
                                ? "opacity-100 transform translate-y-0 scale-100"
                                : "opacity-0 transform translate-y-8 scale-95"
                        }`}
                    >
                        <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
                            <img
                                src={heroImages[current]}
                                alt="Medical Hero Background"
                                className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
                                style={{ minHeight: 410, maxHeight: 480 }}
                            />
                            <div className="absolute inset-0 bg-[#084964]/60 transition-all duration-500" />
                        </div>
                        <div className="relative z-10 flex flex-col h-full justify-center px-8 py-10">
                            <div
                                className={`max-w-md transition-all duration-1200 ease-out delay-300 ${
                                    isVisible.hero
                                        ? "opacity-100 transform translate-x-0"
                                        : "opacity-0 transform -translate-x-8"
                                }`}
                            >
                                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                                    <span className="block text-[#4ADE80] tracking-wide">
                                        EDUKASI KESEHATAN
                                    </span>
                                    <span className="block text-[#13C8D4] tracking-wide">
                                        UNTUK SEMUA
                                    </span>
                                </h1>
                                <p className="text-gray-100 text-sm mb-6">
                                    Baca singkat, dapatkan manfaat besar untuk
                                    kesehatan Anda
                                </p>
                                <button
                                    onClick={() =>
                                        scrollToSection("tentang-kami")
                                    }
                                    className="bg-[#13C8D4] text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-[#0fb3c1] transition-colors mb-6"
                                >
                                    Tentang Kami
                                </button>
                                {/* Search Bar */}
                                <div className="relative mt-2 mb-2">
                                    <input
                                        type="text"
                                        placeholder="Type a command or search..."
                                        className="w-full bg-white rounded-md py-2 px-4 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#13C8D4] text-sm"
                                    />
                                </div>
                            </div>
                            {/* Dots Indicator */}
                            <div
                                className={`absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 transition-all duration-1000 ease-out delay-700 ${
                                    isVisible.hero
                                        ? "opacity-100 transform translate-y-0"
                                        : "opacity-0 transform translate-y-4"
                                }`}
                            >
                                {heroImages.map((_, idx) => (
                                    <button
                                        key={idx}
                                        aria-label={`Pilih slide ${idx + 1}`}
                                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                            current === idx
                                                ? "bg-[#13C8D4] opacity-80 scale-125"
                                                : "bg-white opacity-50"
                                        }`}
                                        onClick={() => setCurrent(idx)}
                                        tabIndex={0}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Services Section */}
                <div className="bg-[#003C56] py-16">
                    <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-8">
                        <div
                            className={`bg-white rounded-lg shadow-xl p-0 md:p-0 transition-all duration-1000 ease-out ${
                                isVisible.services
                                    ? "opacity-100 transform translate-y-0 scale-100"
                                    : "opacity-0 transform translate-y-12 scale-95"
                            }`}
                        >
                            <div className="flex flex-col md:flex-row group">
                                {/* Kartu 4 layanan */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 w-full md:w-2/3">
                                    {/* Gaya Hidup Sehat */}
                                    <div
                                        className={`bg-[#16A34A] text-white p-5 rounded-lg flex flex-col shadow-lg w-[280px] h-[290px] mx-auto transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:-translate-y-2 hover:bg-[#15803d] hover:scale-110 hover:rotate-1 hover:shadow-3xl hover:-translate-y-4 hover:z-10 cursor-pointer ${
                                            isVisible.services
                                                ? "opacity-100 transform translate-y-0 rotate-0"
                                                : "opacity-0 transform translate-y-8 -rotate-3"
                                        }`}
                                        style={{
                                            transitionDelay: isVisible.services
                                                ? "200ms"
                                                : "0ms",
                                        }}
                                    >
                                        <div className="flex items-center mb-2">
                                            <img
                                                src="/storage/icon/IconGayaHidupSehat.svg"
                                                alt="Family Icon"
                                                className="w-8 h-8 mr-2 transition-transform duration-300 group-hover:rotate-12 hover:rotate-45 hover:scale-125"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                }}
                                            />
                                            <span className="font-bold text-base transition-all duration-300 hover:text-yellow-300">
                                                Gaya Hidup Sehat
                                            </span>
                                        </div>
                                        <span className="text-sm transition-all duration-300 hover:text-gray-100">
                                            Tips Sederhana menjaga kebugaran
                                            tubuh, mulai dari olahraga ringan,
                                            tidur cukup, hingga pola hidup
                                            teratur
                                        </span>
                                    </div>
                                    {/* Nutrisi dan Pola Makan */}
                                    <div
                                        className={`bg-[#16A34A] text-white p-5 rounded-lg flex flex-col shadow-lg w-[280px] h-[290px] mx-auto transition-all duration-300 delay-75 group-hover:scale-105 group-hover:shadow-2xl group-hover:-translate-y-2 hover:bg-[#15803d] hover:scale-110 hover:rotate-1 hover:shadow-3xl hover:-translate-y-4 hover:z-10 cursor-pointer ${
                                            isVisible.services
                                                ? "opacity-100 transform translate-y-0 rotate-0"
                                                : "opacity-0 transform translate-y-8 rotate-3"
                                        }`}
                                        style={{
                                            transitionDelay: isVisible.services
                                                ? "400ms"
                                                : "0ms",
                                        }}
                                    >
                                        <div className="flex items-center mb-2">
                                            <img
                                                src="/storage/icon/IconNutrisidanpolamakan.svg"
                                                alt="Nutrition Icon"
                                                className="w-8 h-8 mr-2 transition-transform duration-300 group-hover:rotate-12 hover:rotate-45 hover:scale-125"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                }}
                                            />
                                            <span className="font-bold text-base transition-all duration-300 hover:text-yellow-300">
                                                Nutrisi Dan Pola Makan
                                            </span>
                                        </div>
                                        <span className="text-sm transition-all duration-300 hover:text-gray-100">
                                            Artikel singkat tentang pentingnya
                                            makanan seimbang, manfaat buah,
                                            sayur serta cara mengatur porsi
                                            makan
                                        </span>
                                    </div>
                                    {/* Kesehatan Mental */}
                                    <div
                                        className={`bg-[#16A34A] text-white p-5 rounded-lg flex flex-col shadow-lg w-[280px] h-[290px] mx-auto mt-4 transition-all duration-300 delay-150 group-hover:scale-105 group-hover:shadow-2xl group-hover:-translate-y-2 hover:bg-[#15803d] hover:scale-110 hover:rotate-1 hover:shadow-3xl hover:-translate-y-4 hover:z-10 cursor-pointer ${
                                            isVisible.services
                                                ? "opacity-100 transform translate-y-0 rotate-0"
                                                : "opacity-0 transform translate-y-8 -rotate-2"
                                        }`}
                                        style={{
                                            transitionDelay: isVisible.services
                                                ? "600ms"
                                                : "0ms",
                                        }}
                                    >
                                        <div className="flex items-center mb-2">
                                            <img
                                                src="/storage/icon/IconKesehatanmental.svg"
                                                alt="Brain Icon"
                                                className="w-8 h-8 mr-2 transition-transform duration-300 group-hover:rotate-12 hover:rotate-45 hover:scale-125"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                }}
                                            />
                                            <span className="font-bold text-base transition-all duration-300 hover:text-yellow-300">
                                                Kesehatan Mental
                                            </span>
                                        </div>
                                        <span className="text-sm block mt-2 transition-all duration-300 hover:text-gray-100">
                                            Panduan ringkas untuk mengelola
                                            stress,
                                            <br />
                                            meningkatkan fokus dan
                                            <br />
                                            menjaga pikiran tetap sehat
                                            <br />
                                            setiap hari
                                        </span>
                                    </div>
                                    {/* Tips Harian Hidup Sehat */}
                                    <div
                                        className={`bg-[#16A34A] text-white p-5 rounded-lg flex flex-col shadow-lg w-[280px] h-[290px] mx-auto mt-4 transition-all duration-300 delay-200 group-hover:scale-105 group-hover:shadow-2xl group-hover:-translate-y-2 hover:bg-[#15803d] hover:scale-110 hover:rotate-1 hover:shadow-3xl hover:-translate-y-4 hover:z-10 cursor-pointer ${
                                            isVisible.services
                                                ? "opacity-100 transform translate-y-0 rotate-0"
                                                : "opacity-0 transform translate-y-8 rotate-2"
                                        }`}
                                        style={{
                                            transitionDelay: isVisible.services
                                                ? "800ms"
                                                : "0ms",
                                        }}
                                    >
                                        <div className="flex items-center mb-2">
                                            <img
                                                src="/storage/icon/IconTipshidupsehat.svg"
                                                alt="Tips Icon"
                                                className="w-8 h-8 mr-2 transition-transform duration-300 group-hover:rotate-12 hover:rotate-45 hover:scale-125"
                                                onError={(e) => {
                                                    e.target.style.display =
                                                        "none";
                                                }}
                                            />
                                            <span className="font-bold text-base transition-all duration-300 hover:text-yellow-300">
                                                Tips Harian Hidup Sehat
                                            </span>
                                        </div>
                                        <span className="text-sm block mt-2 transition-all duration-300 hover:text-gray-100">
                                            Informasi praktis yang bisa
                                            <br />
                                            langsung dipraktikkan, dari
                                            <br />
                                            menjaga kebersihan hingga
                                            <br />
                                            menjaga kesehatan mata
                                            <br />
                                            dari gadget.
                                        </span>
                                    </div>
                                </div>
                                {/* Our Services */}
                                <div
                                    className={`flex flex-col justify-center items-start w-full md:w-1/3 bg-white p-7 transition-all duration-1000 ease-out ${
                                        isVisible.services
                                            ? "opacity-100 transform translate-x-0"
                                            : "opacity-0 transform translate-x-8"
                                    }`}
                                    style={{
                                        transitionDelay: isVisible.services
                                            ? "300ms"
                                            : "0ms",
                                    }}
                                >
                                    <h3 className="text-lg font-bold text-red-600 mb-3 transition-colors duration-300 group-hover:text-red-700">
                                        Our Services
                                    </h3>
                                    <h4 className="text-base font-bold text-gray-800 mb-2 leading-tight transition-colors duration-300 group-hover:text-gray-900">
                                        We Provide Usefull Health
                                        <br />
                                        Articles In A Simple Way
                                    </h4>
                                    <p className="text-sm text-[#13C8D4] leading-relaxed mb-4 transition-colors duration-300 group-hover:text-[#0fb3c1]">
                                        Artikel Kesehatan disajikan dengan
                                        bahasa yang mudah di pahami, singkat dan
                                        bermanfaat. Tujuan kami adalah membantu
                                        masyarakat menjaga gaya hidup sehat
                                        tanpa ribet.
                                    </p>
                                    <Link
                                        href="/artikel"
                                        className="inline-block bg-[#13C8D4] text-white px-5 py-2 rounded text-sm font-medium hover:bg-[#0fb3c1] transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                                    >
                                        Membaca Artikel
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tentang Kami Section */}
                <div id="tentang-kami" className="bg-white py-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div
                            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ease-out ${
                                isVisible.about
                                    ? "opacity-100 transform translate-y-0"
                                    : "opacity-0 transform translate-y-10"
                            }`}
                        >
                            {/* Left Content - Text */}
                            <div
                                className={`space-y-6 transition-all duration-1000 ease-out ${
                                    isVisible.about
                                        ? "opacity-100 transform translate-x-0"
                                        : "opacity-0 transform -translate-x-8"
                                }`}
                                style={{
                                    transitionDelay: isVisible.about
                                        ? "200ms"
                                        : "0ms",
                                }}
                            >
                                <h2 className="text-3xl font-bold text-red-600 mb-6">
                                    TENTANG KAMI
                                </h2>
                                <div className="space-y-4 text-gray-700 leading-relaxed">
                                    <p>
                                        Website Artikel{" "}
                                        <span className="text-[#4ADE80] font-medium">
                                            Edukasi Sehat
                                        </span>{" "}
                                        hadir sebagai{" "}
                                        <span className="text-[#13C8D4] font-medium">
                                            sumber informasi kesehatan
                                        </span>{" "}
                                        yang terpercaya dan mudah dipahami oleh
                                        semua kalangan. Kami berkomitmen
                                        menyajikan artikel singkat, ringkas,
                                        namun tetap akurat agar pembaca dapat
                                        memperoleh wawasan kesehatan tanpa harus
                                        membaca penjelasan panjang.
                                    </p>
                                    <p>
                                        <span className="text-[#10b981] font-medium">
                                            Tujuan kami
                                        </span>{" "}
                                        adalah membantu masyarakat menjaga
                                        kesehatan tubuh, pola makan, dan
                                        keseimbangan mental melalui informasi
                                        sederhana yang bisa dipraktikkan dalam
                                        kehidupan sehari-hari.
                                    </p>
                                </div>
                            </div>
                            {/* Right Content - Double Images */}
                            <div
                                className={`flex justify-center items-center relative min-h-[340px] ml-16 md:ml-24 lg:ml-32 transition-all duration-1000 ease-out ${
                                    isVisible.about
                                        ? "opacity-100 transform translate-x-0 scale-100"
                                        : "opacity-0 transform translate-x-8 scale-90"
                                }`}
                                style={{
                                    transitionDelay: isVisible.about
                                        ? "400ms"
                                        : "0ms",
                                }}
                            >
                                {/* Background image with green border */}
                                <div className="border-2 border-[#16A34A] rounded-md p-2 w-[330px] h-[330px] flex items-center justify-center transform translate-x-12">
                                    <img
                                        src="/storage/icon/IconLogoBg.png"
                                        alt="Health Hexagonal Illustration"
                                        className="w-full h-full object-contain"
                                        onError={(e) =>
                                            (e.target.style.display = "none")
                                        }
                                    />
                                </div>
                                {/* Overlay logo image - positioned at left center */}
                                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-[280px] h-[280px] flex justify-center items-center">
                                    <div className="bg-white rounded-md border-2 border-[#16A34A] w-full h-full flex flex-col items-center justify-center p-4 drop-shadow-lg">
                                        <img
                                            src="/storage/icon/IconLogo.png"
                                            alt="Edu Sehat"
                                            className="w-full h-auto max-w-[240px]"
                                            onError={(e) =>
                                                (e.target.style.display =
                                                    "none")
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tujuan Kami Section */}
                <div
                    id="tujuan-kami"
                    className="bg-gradient-to-br from-[#003C56] to-[#084964] py-16"
                >
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                TUJUAN KAMI
                            </h2>
                            <div className="w-24 h-1 bg-[#4ADE80] mx-auto mb-6"></div>
                            <p className="text-gray-200 text-lg max-w-3xl mx-auto">
                                Memberikan edukasi kesehatan yang mudah dipahami
                                dan bermanfaat untuk semua kalangan
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                            {/* Tujuan 1 */}
                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#4ADE80] to-[#16A34A] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#16A34A] transition-colors duration-300">
                                    Edukasi Mudah Dipahami
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Menyajikan informasi kesehatan dengan bahasa
                                    yang sederhana, jelas, dan mudah
                                    dipraktikkan oleh semua kalangan masyarakat.
                                </p>
                            </div>

                            {/* Tujuan 2 */}
                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#13C8D4] to-[#0891B2] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#13C8D4] transition-colors duration-300">
                                    Informasi Terpercaya
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Semua artikel kami bersumber dari referensi
                                    medis terpercaya seperti Kementerian
                                    Kesehatan RI, WHO, dan jurnal ilmiah
                                    internasional.
                                </p>
                            </div>

                            {/* Tujuan 3 */}
                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 10V3L4 14h7v7l9-11h-7z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#F59E0B] transition-colors duration-300">
                                    Praktis & Cepat
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Artikel singkat dan ringkas yang bisa dibaca
                                    dalam 2-5 menit, namun tetap memberikan
                                    manfaat maksimal untuk kesehatan Anda.
                                </p>
                            </div>

                            {/* Tujuan 4 */}
                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#EF4444] transition-colors duration-300">
                                    Kesehatan Mental & Fisik
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Membantu masyarakat menjaga keseimbangan
                                    kesehatan mental dan fisik melalui tips
                                    praktis yang mudah diterapkan setiap hari.
                                </p>
                            </div>

                            {/* Tujuan 5 */}
                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#8B5CF6] to-[#7C3AED] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#8B5CF6] transition-colors duration-300">
                                    Akses untuk Semua
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Memberikan akses informasi kesehatan gratis
                                    untuk semua kalangan, kapan saja dan di mana
                                    saja melalui platform digital.
                                </p>
                            </div>

                            {/* Tujuan 6 */}
                            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 group">
                                <div className="w-16 h-16 bg-gradient-to-br from-[#EC4899] to-[#DB2777] rounded-full flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                                    <svg
                                        className="w-8 h-8 text-white"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                                        />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-[#EC4899] transition-colors duration-300">
                                    Mendorong Gaya Hidup Sehat
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Menginspirasi masyarakat untuk menerapkan
                                    pola hidup sehat melalui artikel yang
                                    memotivasi dan mudah diikuti.
                                </p>
                            </div>
                        </div>

                        {/* Call to Action */}
                        <div className="mt-16 text-center">
                            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto">
                                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                                    Mari Bersama Membangun Masyarakat yang Lebih
                                    Sehat
                                </h3>
                                <p className="text-gray-600 mb-6">
                                    Bergabunglah dengan ribuan pembaca lainnya
                                    yang telah merasakan manfaat dari artikel
                                    edukasi kesehatan kami
                                </p>
                                <Link
                                    href="/artikel"
                                    className="inline-block bg-gradient-to-r from-[#16A34A] to-[#4ADE80] text-white px-8 py-3 rounded-lg text-base font-semibold hover:from-[#15803d] hover:to-[#10b981] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                    Mulai Membaca Sekarang
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Artikel Terbaru Section */}
                <div className="bg-[#003C56] py-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white mb-4">
                                ARTIKEL TERBARU
                            </h2>
                            <p className="text-gray-200 text-lg">
                                Update Kesehatan hari ini
                            </p>
                        </div>

                        {/* Articles Grid */}
                        <div className="relative">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {articles
                                    .slice(
                                        currentArticle * 4,
                                        currentArticle * 4 + 4,
                                    )
                                    .map((article, index) => (
                                        <div
                                            key={article.id}
                                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 hover:-translate-y-2 hover:rotate-1 transition-all duration-500 ease-out cursor-pointer group w-[270px] h-[240px] mx-auto"
                                            style={{
                                                transformOrigin: "center",
                                                zIndex: 1,
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.zIndex = 10;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.zIndex = 1;
                                            }}
                                        >
                                            <div className="relative overflow-hidden">
                                                <img
                                                    src={article.image}
                                                    alt={article.alt}
                                                    className="w-full h-28 object-cover transition-all duration-500 ease-out group-hover:scale-110 group-hover:brightness-110"
                                                    onError={(e) => {
                                                        e.target.src =
                                                            article.fallbackImage;
                                                    }}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            </div>
                                            <div className="p-4 transition-all duration-300 group-hover:bg-gray-50 flex flex-col justify-between h-[112px]">
                                                <h3
                                                    className="text-xs font-semibold text-gray-800 mb-2 leading-tight group-hover:text-[#003C56] transition-colors duration-300 overflow-hidden"
                                                    style={{
                                                        display: "-webkit-box",
                                                        WebkitLineClamp: 3,
                                                        WebkitBoxOrient:
                                                            "vertical",
                                                    }}
                                                >
                                                    {article.title}
                                                </h3>
                                                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                                                    <span className="text-gray-600 font-medium text-xs">
                                                        {article.date}
                                                    </span>
                                                </div>
                                                <div className="flex items-center text-xs text-gray-500">
                                                    <div className="flex items-center space-x-2">
                                                        <img
                                                            src={article.logo}
                                                            alt="Logo"
                                                            className="w-5 h-5 object-contain"
                                                            onError={(e) => {
                                                                e.target.style.display =
                                                                    "none";
                                                            }}
                                                        />
                                                        <span className="text-green-600 font-medium group-hover:text-green-700 transition-colors duration-300 text-xs">
                                                            {article.author}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Hover border effect */}
                                            <div className="absolute inset-0 border-2 border-[#13C8D4] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                        </div>
                                    ))}
                            </div>

                            {/* Navigation Dots */}
                            <div className="flex justify-center mt-8 space-x-3">
                                {Array.from({
                                    length: Math.ceil(articles.length / 4),
                                }).map((_, idx) => (
                                    <button
                                        key={idx}
                                        aria-label={`Tampilkan artikel grup ${
                                            idx + 1
                                        }`}
                                        className={`transition-all duration-300 hover:scale-125 ${
                                            currentArticle === idx
                                                ? "w-4 h-4 bg-[#13C8D4] rounded-full opacity-100 shadow-lg"
                                                : "w-3 h-3 bg-white rounded-full opacity-60 hover:opacity-80"
                                        }`}
                                        onClick={() => setCurrentArticle(idx)}
                                        tabIndex={0}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Artikel Terpopuler Section */}
                <div className="bg-[#003C56] py-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex-1 flex items-center">
                                <h2 className="text-3xl font-bold text-white">
                                    ARTIKEL TERPOPULER
                                </h2>
                            </div>
                            <button className="bg-[#13C8D4] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#0fb3c1] transition-colors flex items-center">
                                LIHAT SEMUA ARTIKEL
                                <svg
                                    className="w-4 h-4 ml-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 5l7 7-7 7"
                                    />
                                </svg>
                            </button>
                        </div>
                        {/* Extended line that spans the full width */}
                        <div className="w-full h-px bg-white opacity-30 mb-8"></div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Gabungan Main Article + Related Articles */}
                            <div className="lg:col-span-2">
                                <div className="bg-white rounded-lg overflow-hidden shadow-lg p-0 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer group">
                                    {/* Gambar utama */}
                                    <div className="relative overflow-hidden">
                                        <img
                                            src="/storage/images/berita5.jpg"
                                            alt="Virgin Coconut Oil"
                                            className="w-full h-64 object-cover transition-all duration-500 ease-out group-hover:scale-110 group-hover:brightness-110"
                                            onError={(e) => {
                                                e.target.src =
                                                    "/storage/images/backgroundherosection.jpg";
                                            }}
                                        />
                                        {/* Judul di atas gambar */}
                                        <div className="absolute bottom-0 left-0 right-0 px-8 py-5 bg-gradient-to-t from-[#003C56]/80 via-[#003C56]/40 to-transparent">
                                            <h3
                                                className="text-lg md:text-xl font-bold mb-0 text-[#D0AA00] drop-shadow group-hover:scale-105 group-hover:text-shadow-lg transition-all duration-300"
                                                style={{
                                                    lineHeight: "1.1",
                                                    textShadow:
                                                        "2px 2px 4px rgba(0,0,0,0.5)",
                                                }}
                                            >
                                                Bukan Minyak Biasa!! Ini 5
                                                Manfaat Virgin Coconut Oil Yang
                                                Jarang Di Ketahui
                                            </h3>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>
                                    {/* Related articles di bawah satu kotak */}
                                    <div className="px-6 py-4">
                                        <div className="flex items-center mb-2">
                                            <span className="text-[#059669] font-semibold text-base mr-2">
                                                Artikel Terkait
                                            </span>
                                            <div className="flex-1 border-t border-gray-300"></div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                            <div className="bg-[#003C56] rounded overflow-hidden shadow hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                                                <img
                                                    src="/storage/images/berita6.jpg"
                                                    alt="Kolang kaling"
                                                    className="w-full h-28 object-cover transition-all duration-300 group-hover:scale-110 group-hover:brightness-110"
                                                    onError={(e) => {
                                                        e.target.src =
                                                            "/storage/images/backgroundherosection2.jpg";
                                                    }}
                                                />
                                                <div className="p-3">
                                                    <h5 className="text-white font-medium text-xs md:text-sm leading-tight group-hover:text-[#D0AA00] transition-colors duration-300">
                                                        9 Manfaat Kolang kaling
                                                        yang perlu kamu ketahui
                                                    </h5>
                                                </div>
                                            </div>
                                            <div className="bg-[#003C56] rounded overflow-hidden shadow hover:shadow-xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                                                <img
                                                    src="/storage/images/berita7.jpg"
                                                    alt="Telinga"
                                                    className="w-full h-28 object-cover transition-all duration-300 group-hover:scale-110 group-hover:brightness-110"
                                                    onError={(e) => {
                                                        e.target.src =
                                                            "/storage/images/backgroundherosection3.jpg";
                                                    }}
                                                />
                                                <div className="p-3">
                                                    <h5 className="text-white font-medium text-xs md:text-sm leading-tight group-hover:text-[#D0AA00] transition-colors duration-300">
                                                        Jangan Tunggu
                                                        Bermasalah, Begini Cara
                                                        Menjaga Kesehatan
                                                        Telinga
                                                    </h5>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar */}
                            <div className="lg:col-span-1">
                                {/* Tag Terpopuler */}
                                <div className="p-6 mb-6">
                                    <h4 className="text-white font-bold mb-4">
                                        Tag Terpopuler
                                    </h4>
                                    <div className="space-y-2">
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #olahragakan
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #immunitas
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #olahraga
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #mentalhealth
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #tidurberkualitas
                                        </a>
                                    </div>
                                </div>

                                {/* Topik Hangat */}
                                <div className="p-6">
                                    <h4 className="text-white font-bold mb-4">
                                        Topik Hangat
                                    </h4>
                                    <div className="space-y-2">
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #covidpandemi
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #musimpancaroba
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #flu
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #batukpilek
                                        </a>
                                        <a
                                            href="#"
                                            className="block text-[#08A840] hover:text-[#10b981] text-sm"
                                        >
                                            #tipscepat
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Kontak Section */}
                <div className="bg-[#003C56] py-16">
                    <div
                        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ease-out ${
                            isVisible.contact
                                ? "opacity-100 transform translate-y-0"
                                : "opacity-0 transform translate-y-12"
                        }`}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                            {/* Left Side - Contact Form */}
                            <div
                                className={`lg:col-span-2 bg-[#084964] rounded-lg p-8 transition-all duration-1000 ease-out ${
                                    isVisible.contact
                                        ? "opacity-100 transform translate-x-0"
                                        : "opacity-0 transform -translate-x-8"
                                }`}
                                style={{
                                    transitionDelay: isVisible.contact
                                        ? "200ms"
                                        : "0ms",
                                }}
                            >
                                <h2 className="text-2xl font-bold text-white mb-2">
                                    KONTAK
                                </h2>
                                <p className="text-gray-300 mb-6 text-sm">
                                    Ajukan Pertanyaan sehat anda
                                </p>

                                <form className="space-y-4">
                                    {/* Nama Input */}
                                    <div>
                                        <label className="block text-white text-sm font-medium mb-2">
                                            Nama
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Masukkan nama anda"
                                            className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#13C8D4] text-gray-900 placeholder-gray-500"
                                        />
                                    </div>

                                    {/* Email Input */}
                                    <div>
                                        <label className="block text-white text-sm font-medium mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="Masukkan email anda"
                                            className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#13C8D4] text-gray-900 placeholder-gray-500"
                                        />
                                    </div>

                                    {/* Pertanyaan Textarea */}
                                    <div>
                                        <label className="block text-white text-sm font-medium mb-2">
                                            Pertanyaan
                                        </label>
                                        <textarea
                                            rows="6"
                                            placeholder="Masukkan pertanyaan anda"
                                            className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#13C8D4] text-gray-900 placeholder-gray-500 resize-none"
                                        ></textarea>
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        className="bg-[#16A34A] hover:bg-[#15803d] text-white font-semibold py-2 px-6 rounded-md transition-colors duration-200"
                                    >
                                        KIRIM
                                    </button>
                                </form>
                            </div>

                            {/* Right Side - Contact Info */}
                            <div
                                className={`lg:col-span-3 bg-white rounded-lg p-10 transition-all duration-1000 ease-out ${
                                    isVisible.contact
                                        ? "opacity-100 transform translate-x-0"
                                        : "opacity-0 transform translate-x-8"
                                }`}
                                style={{
                                    transitionDelay: isVisible.contact
                                        ? "400ms"
                                        : "0ms",
                                }}
                            >
                                <h3 className="text-xl font-bold text-[#13C8D4] mb-4">
                                    TETAP TERHUBUNG DENGAN KAMI
                                </h3>
                                <p className="text-gray-700 text-sm mb-6 leading-relaxed">
                                    Kesehatan bukan hanya tentang tubuh, tapi
                                    juga tentang pengetahuan. Jika kamu punya
                                    pertanyaan, saran, atau ingin berbagi
                                    pengalaman seputar gaya hidup sehat, kami
                                    siap mendengarkan dan membantu. Tim kami
                                    akan memberikan tanggapan secepat mungkin
                                    untuk setiap pesan yang masuk.
                                </p>

                                {/* Contact Details */}
                                <div className="space-y-6">
                                    {/* Top Row - Phone and Email */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        {/* Phone */}
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-[#13C8D4] rounded-full flex items-center justify-center">
                                                <svg
                                                    className="w-6 h-6 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-gray-800 font-semibold text-base">
                                                    No Telepon
                                                </p>
                                                <p className="text-gray-600 text-sm">
                                                    081357037313
                                                </p>
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-[#13C8D4] rounded-full flex items-center justify-center">
                                                <svg
                                                    className="w-6 h-6 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-gray-800 font-semibold text-base">
                                                    Email
                                                </p>
                                                <p className="text-gray-600 text-sm">
                                                    edukasiarticle@gmail.com
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Website and Location Row */}
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        {/* Website */}
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-[#13C8D4] rounded-full flex items-center justify-center">
                                                <svg
                                                    className="w-6 h-6 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.559-.499-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.559.499.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.497-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div>
                                                <p className="text-gray-800 font-semibold text-base">
                                                    Website
                                                </p>
                                                <p className="text-gray-600 text-sm">
                                                    www.edukasikesehatan.id
                                                </p>
                                            </div>
                                        </div>

                                        {/* Location */}
                                        <div className="flex items-center space-x-4">
                                            <div className="w-12 h-12 bg-[#13C8D4] rounded-full flex items-center justify-center flex-shrink-0">
                                                <svg
                                                    className="w-6 h-6 text-white"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-gray-800 font-semibold text-base">
                                                    Lokasi
                                                </p>
                                                <p className="text-gray-600 text-sm leading-relaxed">
                                                    Perumahan Guru Tlangoh,
                                                    Kec.TanjungBumi,
                                                    Kab.Bangkalan
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Social Media */}
                                <div className="mt-12">
                                    <p className="text-[#13C8D4] text-sm font-medium mb-5">
                                        Ikuti kami untuk tips singkat dan
                                        inspirasi sehat setiap hari!
                                    </p>
                                    <div className="flex space-x-3">
                                        {/* Facebook */}
                                        <a
                                            href="#"
                                            className="w-8 h-8 bg-[#1877F2] rounded flex items-center justify-center hover:bg-[#166FE5] transition-colors"
                                            title="Facebook"
                                        >
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                            </svg>
                                        </a>
                                        {/* Twitter */}
                                        <a
                                            href="#"
                                            className="w-8 h-8 bg-[#1DA1F2] rounded flex items-center justify-center hover:bg-[#1A91DA] transition-colors"
                                            title="Twitter"
                                        >
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                            </svg>
                                        </a>
                                        {/* Instagram */}
                                        <a
                                            href="#"
                                            className="w-8 h-8 bg-gradient-to-r from-[#E4405F] to-[#F77737] rounded flex items-center justify-center hover:from-[#D73552] hover:to-[#E96F33] transition-colors"
                                            title="Instagram"
                                        >
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                            </svg>
                                        </a>
                                        {/* LinkedIn */}
                                        <a
                                            href="#"
                                            className="w-8 h-8 bg-[#0077B5] rounded flex items-center justify-center hover:bg-[#006BA1] transition-colors"
                                            title="LinkedIn"
                                        >
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                            </svg>
                                        </a>
                                        {/* YouTube */}
                                        <a
                                            href="#"
                                            className="w-8 h-8 bg-[#FF0000] rounded flex items-center justify-center hover:bg-[#E60000] transition-colors"
                                            title="YouTube"
                                        >
                                            <svg
                                                className="w-4 h-4 text-white"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="bg-[#003C56] py-16">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div
                            className={`transition-all duration-1000 ease-out ${
                                isVisible.faq
                                    ? "opacity-100 transform translate-y-0"
                                    : "opacity-0 transform translate-y-12"
                            }`}
                        >
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                                {/* Left Side - FAQ Questions */}
                                <div className="space-y-4">
                                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 opacity-80 hover:opacity-100 transition-opacity duration-300">
                                        Frequently Asked Questions
                                    </h2>

                                    {faqData.map((faq) => (
                                        <div
                                            key={faq.id}
                                            className={`group rounded-lg shadow-md overflow-hidden transition-all duration-500 ease-in-out transform hover:shadow-xl hover:scale-[1.02] ${
                                                openFAQ === faq.id
                                                    ? "bg-[#16A34A] text-white opacity-100 scale-[1.02] shadow-xl"
                                                    : hoveredFAQ === faq.id
                                                      ? "bg-white opacity-100 shadow-xl scale-[1.02]"
                                                      : "bg-white opacity-60"
                                            }`}
                                            onMouseEnter={() =>
                                                setHoveredFAQ(faq.id)
                                            }
                                            onMouseLeave={() =>
                                                setHoveredFAQ(null)
                                            }
                                        >
                                            <button
                                                className={`w-full px-6 py-4 text-left flex items-center justify-between transition-all duration-300 ease-in-out ${
                                                    openFAQ === faq.id
                                                        ? "bg-[#16A34A] text-white hover:bg-[#15803d]"
                                                        : hoveredFAQ === faq.id
                                                          ? "bg-gray-50 text-gray-900"
                                                          : "bg-white text-gray-600"
                                                }`}
                                                onClick={() =>
                                                    toggleFAQ(faq.id)
                                                }
                                            >
                                                <div className="flex items-center gap-3">
                                                    {/* Nomor untuk state expanded */}
                                                    {openFAQ === faq.id ? (
                                                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                                                            <span className="text-[#16A34A] font-bold text-sm">
                                                                {faq.id}
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <div
                                                            className={`w-8 h-8 bg-[#16A34A] rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                                                                hoveredFAQ ===
                                                                faq.id
                                                                    ? "opacity-100 bg-[#0f7a2a]"
                                                                    : "opacity-70"
                                                            }`}
                                                        >
                                                            <span className="text-white font-bold text-sm">
                                                                {faq.id}
                                                            </span>
                                                        </div>
                                                    )}
                                                    <span
                                                        className={`font-medium text-sm pr-4 transition-all duration-300 ${
                                                            openFAQ === faq.id
                                                                ? "text-white"
                                                                : hoveredFAQ ===
                                                                    faq.id
                                                                  ? "text-[#0f7a2a] opacity-100"
                                                                  : "text-[#16A34A] opacity-70"
                                                        }`}
                                                    >
                                                        {faq.question}
                                                    </span>
                                                </div>
                                                <svg
                                                    className={`w-5 h-5 transform transition-all duration-300 flex-shrink-0 ${
                                                        openFAQ === faq.id
                                                            ? "rotate-180 text-white"
                                                            : hoveredFAQ ===
                                                                faq.id
                                                              ? "text-[#0f7a2a] opacity-100"
                                                              : "text-[#16A34A] opacity-70"
                                                    }`}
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
                                            </button>
                                            {openFAQ === faq.id && (
                                                <div className="px-6 pb-6 bg-[#16A34A] text-white">
                                                    <div className="pt-2">
                                                        <p className="text-white text-sm leading-relaxed font-medium mb-3">
                                                            Website ini membantu
                                                            kamu memahami
                                                            informasi kesehatan
                                                            dengan cepat dan
                                                            praktis.
                                                        </p>
                                                        <p className="text-white text-sm leading-relaxed opacity-95">
                                                            {faq.answer}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {/* Right Side - Illustration */}
                                <div
                                    className={`flex justify-center px-8 py-12 transition-all duration-1000 ease-out delay-300 opacity-70 hover:opacity-100 ${
                                        isVisible.faq
                                            ? "opacity-70 hover:opacity-100 transform translate-x-0"
                                            : "opacity-0 transform translate-x-8"
                                    }`}
                                >
                                    <div className="relative flex justify-center w-full mt-16 group">
                                        <img
                                            src="/storage/images/ilustrasi6.png"
                                            alt="FAQ Illustration"
                                            className="max-w-xs md:max-w-sm lg:max-w-md h-auto rounded-lg shadow-lg mx-auto transition-all duration-300 group-hover:shadow-xl group-hover:scale-105"
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Google Maps Section */}
                <div className="bg-[#003C56] pt-16 pb-0">
                    {/* Header Section dengan container */}
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                        <div className="text-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Lokasi Kami
                            </h2>
                            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                                Kunjungi pusat edukasi kesehatan kami untuk
                                konsultasi dan informasi lebih lanjut
                            </p>
                        </div>
                    </div>

                    {/* Maps Section Full Width */}
                    <div className="w-full">
                        <div className="bg-white shadow-xl overflow-hidden">
                            <div className="relative">
                                {/* === IFRAME EMBED FULL WIDTH === */}
                                <div className="w-full">
                                    {/* Tinggi sedang dengan lebar penuh untuk tampilan horizontal yang lebih besar */}
                                    <div className="relative w-full h-96">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.17960882796!2d112.78574977357243!3d-7.333715872128369!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fab87edcad15%3A0xb26589947991eea1!2sUniversitas%20Pembangunan%20Nasional%20%E2%80%9CVeteran%E2%80%9D%20Jawa%20Timur!5e0!3m2!1sen!2sid!4v1777208128186!5m2!1sen!2sid"
                                            title="Lokasi Google Maps - UPN Veteran Jawa Timur"
                                            className="absolute inset-0 w-full h-full border-0"
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                        />
                                    </div>
                                </div>
                                {/* === /IFRAME EMBED === */}
                            </div>

                            {/* (Opsional) Tombol buka langsung di Google Maps/app */}
                            <div className="p-4 border-t flex items-center justify-between max-w-6xl mx-auto">
                                <span className="text-sm text-gray-600">
                                    Klik peta atau tombol di kanan untuk membuka
                                    di Google Maps
                                </span>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Universitas+Pembangunan+Nasional+Veteran+Jawa+Timur"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#003C56] text-white hover:opacity-90 transition"
                                >
                                    Buka di Google Maps
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="w-4 h-4 fill-current"
                                    >
                                        <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3z" />
                                        <path d="M5 5h5V3H3v7h2z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
