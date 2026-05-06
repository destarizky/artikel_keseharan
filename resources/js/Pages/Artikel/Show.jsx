import React from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function Show() {
    // Data dummy untuk sidebar "Informasi Lainnya"
    const relatedArticles = [
        {
            id: 1,
            title: "Jangan sepelekan ! 10 Penyebab campak yang di sepelekan...",
            image: "/storage/images/berita1.jpg",
        },
        {
            id: 2,
            title: "8 Cara Merawat Ginjal agar sehat dan cegah penyakit Ginjal...",
            image: "/storage/images/berita2.jpg",
        },
        {
            id: 3,
            title: "Tips Mencegah Diabetes Melitus untuk Hidup yang Lebih Sehat...",
            image: "/storage/images/berita3.jpg",
        },
    ];

    return (
        <>
            <Head title="Detail Artikel - Edukasi Kesehatan" />
            <Navbar />

            {/* Hero Image Section (Full width, overlay) */}
            <section className="relative w-full h-[60vh] min-h-[400px] flex items-end">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="/storage/images/berita1.jpg"
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                    {/* Dark gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                </div>

                {/* Text Content Overlay */}
                <div className="relative z-10 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-12">
                    <span className="inline-block bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-sm mb-4">
                        Penyakit Luar
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-4xl">
                        Jangan sepelekan ! 10 Penyebab campak yang di sepelekan
                    </h1>
                </div>
            </section>

            {/* Main Content Area */}
            <section className="py-12 bg-white">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Left Column (Author + Article Content) */}
                        <div className="lg:w-2/3">
                            {/* Author Header */}
                            <div className="flex items-center space-x-4 mb-8">
                                <img
                                    src="/storage/Icon/Avatar Image.svg"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src =
                                            "/storage/images/berita1.jpg";
                                    }}
                                    alt="Dr. Anggun Farahdina"
                                    className="w-14 h-14 rounded-full object-cover shadow-sm bg-gray-100"
                                />
                                <div>
                                    <h4 className="text-base font-bold text-gray-900 leading-tight">
                                        Dr. Anggun Farahdina
                                    </h4>
                                    <p className="text-xs text-gray-500 mt-1">
                                        24 November 2024
                                    </p>
                                </div>
                            </div>

                            {/* Article Body */}
                            <div className="prose prose-lg text-gray-700 max-w-none space-y-6 text-sm md:text-base leading-relaxed">
                                <p>
                                    Jangan Sepelekan! Banyak orang masih
                                    menganggap campak sebagai penyakit ringan,
                                    padahal ada berbagai penyebab yang sering
                                    diabaikan. Kurangnya kesadaran akan
                                    penularan virus, rendahnya tingkat vaksinasi
                                    di beberapa daerah, hingga pola hidup yang
                                    kurang higienis turut menjadi faktor pemicu
                                    utama mewabahnya kembali penyakit ini.
                                </p>
                                <p>
                                    Penganugerahan artikel kesehatan ini
                                    tertuang dalam laporan kesehatan nasional
                                    tahun ini, yang menetapkan bahwa menjaga
                                    kekebalan tubuh sangat penting untuk
                                    mengantisipasi masuknya virus baru tanpa
                                    pandang usia. Walaupun sering menyerang
                                    anak-anak, campak juga terbukti banyak
                                    menjangkiti orang dewasa dengan sistem imun
                                    yang lemah atau mereka yang sebelumnya belum
                                    pernah divaksinasi.
                                </p>
                                <p>
                                    Pelaksana tugas (Plt) Kepala Dinas
                                    Kesehatan, dalam sambutannya pada apel pagi
                                    di balai kota menyampaikan rasa bangga atas
                                    pencapaian ini. "Kesadaran kesehatan harus
                                    terus dipupuk dalam menjaga keamanan
                                    keluarga di lingkungan pemerintahan
                                    Kabupaten Bangkalan. Semoga menjadi motivasi
                                    bagi kita semua untuk terus berkarya dengan
                                    integritas." ujarnya.
                                </p>
                                <p>
                                    Vaksinasi merupakan bentuk apresiasi yang
                                    diberikan kepada sistem pertahanan tubuh di
                                    bidang kesehatan atas kontribusinya dalam
                                    mendukung keamanan warga tingkat seluler.
                                    Keberhasilan tubuh menerima vaksin ini juga
                                    menjadi bukti pentingnya peran asupan
                                    nutrisi yang kuat dalam merawat sel-sel di
                                    dalam pemerintahan biologi organ secara
                                    keseluruhan.
                                </p>
                                <p>
                                    Keputusan untuk memperketat protokol
                                    kesehatan secara nasional sudah mulai
                                    berlaku sejak bulan lalu dan diterapkan
                                    secara resmi. Semoga prestasi kesehatan ini
                                    terus menginspirasi yang lainnya untuk
                                    memberikan yang terbaik bagi keluarga dan
                                    negara tercinta.
                                </p>
                            </div>
                        </div>

                        {/* Right Column (Social Share + Sidebar) */}
                        <div className="lg:w-1/3">
                            {/* Social Icons Grid */}
                            <div className="grid grid-cols-4 gap-4 mb-10">
                                {/* FB */}
                                <a
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z" />
                                    </svg>
                                </a>
                                {/* Twitter/X */}
                                <a
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                    </svg>
                                </a>
                                {/* Instagram */}
                                <a
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                    </svg>
                                </a>
                                {/* LinkedIn */}
                                <a
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </a>
                                {/* WhatsApp */}
                                <a
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M12.012 2.008c-5.467 0-9.897 4.433-9.897 9.9 0 1.748.455 3.454 1.32 4.954L2.008 22l5.253-1.378c1.454.793 3.1 1.21 4.751 1.21h.004c5.466 0 9.896-4.433 9.896-9.9 0-2.65-1.032-5.143-2.906-7.017-1.874-1.874-4.366-2.907-7.014-2.907zm0 16.592c-1.479 0-2.883-.396-4.133-1.146l-.296-.176-3.072.805.821-2.996-.194-.308c-.822-1.31-1.255-2.83-1.255-4.404 0-4.568 3.717-8.286 8.286-8.286 2.215 0 4.295.863 5.86 2.428 1.564 1.565 2.426 3.645 2.426 5.86 0 4.567-3.717 8.285-8.285 8.285zm4.544-6.208c-.249-.125-1.475-.729-1.704-.813-.229-.083-.396-.125-.562.125-.167.25-.646.812-.792.979-.146.167-.292.188-.542.063-.25-.125-1.052-.388-2.004-1.238-.74-.662-1.239-1.48-1.385-1.729-.146-.25-.016-.385.109-.509.112-.112.25-.292.375-.438.125-.146.167-.25.25-.417.083-.167.042-.313-.021-.438-.063-.125-.562-1.354-.771-1.854-.203-.485-.41-.421-.562-.428-.146-.006-.312-.006-.479-.006-.167 0-.438.063-.667.313-.229.25-.875.854-.875 2.083 0 1.229.896 2.417 1.021 2.583.125.167 1.761 2.688 4.267 3.771.597.259 1.063.414 1.428.53.599.191 1.144.164 1.575.1.486-.073 1.475-.603 1.684-1.188.209-.584.209-1.084.146-1.188-.063-.105-.229-.168-.479-.293z" />
                                    </svg>
                                </a>
                                {/* Link / Copy */}
                                <a
                                    href="#"
                                    className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                                >
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                                    </svg>
                                </a>
                            </div>

                            {/* Informasi Lainnya */}
                            <div>
                                <h3 className="text-[#3b82f6] font-bold text-lg mb-6">
                                    Informasi Lainnya
                                </h3>

                                <div className="space-y-4">
                                    {relatedArticles.map((article) => (
                                        <div
                                            key={article.id}
                                            className="group cursor-pointer border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow transition"
                                        >
                                            {/* Top half: Image */}
                                            <div className="h-32 w-full overflow-hidden">
                                                <img
                                                    src={article.image}
                                                    alt={article.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                            {/* Bottom half: Title + Arrow */}
                                            <div className="p-4 bg-white flex items-center justify-between">
                                                <h4 className="text-xs font-bold text-gray-800 leading-snug line-clamp-3 pr-2">
                                                    {article.title}
                                                </h4>
                                                <svg
                                                    className="w-5 h-5 text-gray-600 shrink-0"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
