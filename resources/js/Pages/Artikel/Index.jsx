import React from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "../../Components/Navbar";
import Footer from "../../Components/Footer";

export default function Artikel() {
    return (
        <>
            <Head title="Artikel - Edukasi Kesehatan" />
            <Navbar />

            {/* Hero Section */}
            <section className="pt-28 pb-16 bg-[#1e3a5f]">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5">
                            Artikel{" "}
                            <span className="text-green-400">
                                Edukasi Kesehatan
                            </span>
                        </h1>
                        <p className="text-lg text-gray-200 max-w-3xl mx-auto">
                            Temukan berbagai artikel kesehatan yang informatif
                            dan mudah dipahami
                        </p>
                    </div>
                </div>
            </section>

            {/* Article Grid Section */}
            <section className="py-12 bg-white">
                <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Generate 6 identical cards as requested */}
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <Link
                                href={`/artikel/${item}`}
                                key={item}
                                className="bg-white flex flex-col border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded overflow-hidden cursor-pointer"
                            >
                                {/* Cover Image */}
                                <div className="h-56 relative w-full overflow-hidden">
                                    <img
                                        src="/storage/images/berita1.jpg"
                                        alt="Thumbnail Berita"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Article Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="mb-3">
                                        <span className="inline-block bg-green-100 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                            Penyakit Badan
                                        </span>
                                    </div>
                                    <h3 className="text-[#1e3a5f] font-extrabold text-[1.1rem] leading-snug mb-3">
                                        Jangan sepelekan ! 10 Penyebab campak
                                        yang di sepelekan
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-5 line-clamp-4 leading-relaxed">
                                        Jangan Sepelekan! Banyak orang masih
                                        menganggap campak sebagai penyakit
                                        ringan, padahal ada berbagai penyebab
                                        yang sering diabaikan. Kurangnya
                                        kesadaran akan penularan virus,
                                        rendahnya......
                                    </p>

                                    {/* Date */}
                                    <div className="mt-auto">
                                        <p className="text-[13px] font-bold text-green-600">
                                            24 November 2024
                                        </p>
                                    </div>
                                </div>

                                {/* Author Footer */}
                                <div className="bg-[#1e3a5f] px-5 py-4 flex items-center space-x-3 rounded-b">
                                    <img
                                        src="/storage/Avatar Image/avatar.png" // Mengarah ke folder Avatar Image
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src =
                                                "/storage/Icon/Avatar Image.svg"; // fallback
                                        }}
                                        alt="Dr. Anggun Farahdina"
                                        className="w-11 h-11 rounded-md object-cover bg-white p-0.5"
                                    />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-white tracking-widest leading-tight">
                                            Edukasi{" "}
                                            <span className="text-green-500">
                                                Kesehatan
                                            </span>
                                        </span>
                                        <span className="text-xs text-gray-200 mt-0.5 tracking-wide">
                                            Dr.Anggun Farahdina
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="mt-14 flex justify-center items-center space-x-2">
                        <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-700 flex items-center">
                            <span className="mr-1">‹</span> Previous
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded border border-red-200 bg-pink-100 text-red-500 text-sm font-semibold">
                            1
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded text-gray-700 hover:bg-gray-100 text-sm font-semibold">
                            2
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded text-gray-700 hover:bg-gray-100 text-sm font-semibold">
                            3
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded text-gray-700 hover:bg-gray-100 text-sm font-semibold">
                            4
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded text-gray-700 hover:bg-gray-100 text-sm font-semibold">
                            5
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center rounded text-gray-700 hover:bg-gray-100 text-sm font-semibold">
                            6
                        </button>
                        <span className="px-2 text-gray-700 font-bold tracking-widest">
                            ...
                        </span>
                        <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:text-gray-900 flex items-center">
                            Next <span className="ml-1">›</span>
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
