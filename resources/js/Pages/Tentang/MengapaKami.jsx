import React, { useEffect, useRef, useState } from "react";
import { ShieldCheck, Clock, BookOpen, Users } from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description, delay, isVisible }) => (
    <div
        className={`bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 ease-out transform group ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        style={{ transitionDelay: `${delay}ms` }}
    >
        <div className="w-14 h-14 bg-[#1e5a7a]/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00d9a3] transition-colors duration-300">
            <Icon className="w-7 h-7 text-[#1e5a7a] group-hover:text-white transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-bold text-[#1e5a7a] mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
);

export default function MengapaKami() {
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

    const features = [
        {
            icon: ShieldCheck,
            title: "Informasi Terpercaya",
            description:
                "Ditinjau dan dikurasi berdasarkan sumber literatur medis yang kredibel sehingga meminimalisir kesalahan info.",
        },
        {
            icon: Clock,
            title: "Singkat & Praktis",
            description:
                "Waktu Anda berharga. Kami menyajikan inti sari dari informasi kesehatan sehingga dapat dipahami dalam 3-5 menit baca.",
        },
        {
            icon: BookOpen,
            title: "Bahasa Sederhana",
            description:
                "Menghindari penggunaan jargon medis rumit. Agar bisa langsung diserap oleh semua usia dan berbagai latar belakang masyarakat.",
        },
        {
            icon: Users,
            title: "Komunitas Tumbuh",
            description:
                "Bagian dari dedikasi kami membantu menciptakan lingkungan di mana semua orang merawat keluarga dengan referensi tepat.",
        },
    ];

    return (
        <section ref={sectionRef} className="py-24 bg-gray-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span
                        className={`inline-block py-1 px-3 rounded-full bg-green-100 text-[#00d9a3] text-sm font-semibold tracking-wider uppercase mb-4 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        Mengapa Memilih Kami?
                    </span>
                    <h2
                        className={`text-3xl md:text-5xl font-bold text-[#1e5a7a] mb-6 transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        Nilai Utama dalam Setiap Baris Artikel Kesehatan Kami
                    </h2>
                    <p
                        className={`text-lg text-gray-600 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                    >
                        Kami bukan sekadar platform artikel biasa. Kami
                        memberikan jaminan konten yang bermanfaat nyata untuk
                        menjaga kebugaran Anda.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <FeatureCard
                            key={index}
                            {...feature}
                            delay={300 + index * 150}
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
