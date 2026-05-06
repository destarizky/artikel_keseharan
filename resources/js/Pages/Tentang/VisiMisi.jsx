import React, { useEffect, useRef, useState } from "react";
import { Target, Lightbulb, HeartPulse } from "lucide-react";

export default function VisiMisi() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 },
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="pt-40 md:pt-48 pb-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#1e5a7a] mb-4">
                        Tujuan Kami
                    </h2>
                    <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                        Kami berdedikasi penuh untuk menyederhanakan informasi
                        medis agar mudah dipahami, menjadikannya panduan praktis
                        yang bisa Anda terapkan kapan saja untuk mencapai
                        kesehatan optimal.
                    </p>
                    <div className="w-24 h-1 bg-[#00d9a3] mx-auto rounded-full"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Visi */}
                    <div
                        className={`bg-[#1e5a7a] p-8 md:p-12 rounded-2xl shadow-xl transition-all duration-1000 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
                    >
                        <div className="w-14 h-14 bg-[#00d9a3] rounded-xl flex items-center justify-center mb-6 shadow-lg">
                            <Lightbulb className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Visi Kami
                        </h3>
                        <p className="text-gray-200 leading-relaxed text-lg">
                            Menjadi platform edukasi kesehatan digital terdepan
                            di Indonesia yang dipercaya masyarakat untuk
                            mendapatkan informasi medis yang akurat, singkat,
                            dan mudah dipahami demi mewujudkan generasi yang
                            lebih sehat dan peduli terhadap pola hidup sehat.
                        </p>
                    </div>

                    {/* Misi */}
                    <div
                        className={`bg-[#1e5a7a] p-8 md:p-12 rounded-2xl shadow-xl transition-all duration-1000 delay-300 transform ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
                    >
                        <div className="w-14 h-14 bg-[#00d9a3] rounded-xl flex items-center justify-center mb-6 shadow-lg">
                            <Target className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Misi Kami
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <HeartPulse className="w-6 h-6 text-[#00d9a3] flex-shrink-0 mt-0.5" />
                                <span className="text-gray-200 text-lg">
                                    Menyediakan artikel kesehatan berbasis bukti
                                    medis namun dibalut dengan bahasa awam yang
                                    ringkas agar mudah dicerna semua kalangan.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <HeartPulse className="w-6 h-6 text-[#00d9a3] flex-shrink-0 mt-0.5" />
                                <span className="text-gray-200 text-lg">
                                    Memerangi hoaks atau misinformasi seputar
                                    kesehatan yang sering menyebar di tengah
                                    masyarakat.
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <HeartPulse className="w-6 h-6 text-[#00d9a3] flex-shrink-0 mt-0.5" />
                                <span className="text-gray-200 text-lg">
                                    Mendorong literasi kesehatan sebagai aksi
                                    nyata dalam tindakan pencegahan (preventif)
                                    dan penanganan berbagai penyakit.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
