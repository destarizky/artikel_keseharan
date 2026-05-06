import React, { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

const AnimatedCounter = ({
    value,
    suffix = "",
    isVisible,
    duration = 2000,
}) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const frameRate = 1000 / 60; // 60fps
        const totalFrames = Math.round(duration / frameRate);
        let frame = 0;

        const counter = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            // Easing function (easeOutExpo) for spinning/slowing down effect
            const easeOut =
                progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentCount = Math.round(easeOut * value);

            if (frame === totalFrames) {
                setCount(value);
                clearInterval(counter);
            } else {
                setCount(currentCount);
            }
        }, frameRate);

        return () => clearInterval(counter);
    }, [isVisible, value, duration]);

    // Format number to have dots for thousands, e.g., 10000 -> 10.000
    const formattedCount = count.toLocaleString("id-ID");

    return (
        <span>
            {formattedCount}
            {suffix}
        </span>
    );
};

const HeroSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const statsRef = useRef(null);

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

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative bg-[#1e5a7a]">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage:
                        "url('/storage/images/backgroundherosection.jpg')",
                }}
            >
                {/* Dark Overlay for better text readability */}
                <div className="absolute inset-0 bg-[#1e5a7a]/70"></div>
            </div>

            {/* Content Container */}
            {/* Changed bottom padding to make room for overlapping stats box */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-32 md:pt-24 md:pb-40 lg:pt-32 lg:pb-48">
                <div className="max-w-xl">
                    {/* Title */}
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 leading-tight">
                        <span className="text-[#00d9a3]">
                            EDUKASI KESEHATAN
                        </span>
                        <br />
                        <span className="text-white">UNTUK SEMUA</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-white text-base md:text-lg mb-6 opacity-90">
                        Baca singkat, dapatkan manfaat besar untuk kesehatan
                        Anda
                    </p>

                    {/* CTA Button */}
                    <button className="bg-[#00d9a3] hover:bg-[#00c28f] text-white font-medium px-6 py-2.5 rounded-md transition-colors duration-300 mb-6 shadow-lg text-sm">
                        Baca Artikel
                    </button>

                    {/* Search Bar */}
                    <div className="relative max-w-sm">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Type a command or search..."
                            className="w-full px-4 py-2.5 pl-10 rounded-md bg-white text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00d9a3] shadow-md"
                        />
                    </div>
                </div>

                {/* Statistics Section - Overlapping the next section */}
                <div
                    ref={statsRef}
                    className={`absolute bottom-0 left-0 right-0 translate-y-1/2 px-4 sm:px-6 lg:px-8 transition-all duration-1000 transform ${isVisible ? "opacity-100" : "opacity-0 translate-y-[60%]"}`}
                >
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-[#053b50] py-8 md:py-12 px-6 rounded-sm shadow-2xl">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                                {/* Stat 1 */}
                                <div
                                    className={`text-center relative transition-all duration-700 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                                >
                                    <div className="text-white text-4xl md:text-5xl font-bold mb-3">
                                        <AnimatedCounter
                                            value={500}
                                            suffix="+"
                                            isVisible={isVisible}
                                            duration={2000}
                                        />
                                    </div>
                                    <p className="text-gray-200 text-xs md:text-sm font-medium leading-relaxed">
                                        Artikel edukasi kesehatan
                                        <br />
                                        singkat dan informatif.
                                    </p>
                                </div>

                                {/* Stat 2 */}
                                <div
                                    className={`text-center relative transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                                >
                                    <div className="text-white text-4xl md:text-5xl font-bold mb-3">
                                        <AnimatedCounter
                                            value={10000}
                                            suffix="+"
                                            isVisible={isVisible}
                                            duration={2500}
                                        />
                                    </div>
                                    <p className="text-gray-200 text-xs md:text-sm font-medium leading-relaxed">
                                        Pembaca aktif setiap bulan.
                                    </p>
                                </div>

                                {/* Stat 3 */}
                                <div
                                    className={`text-center relative transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                                >
                                    <div className="text-white text-4xl md:text-5xl font-bold mb-3">
                                        <AnimatedCounter
                                            value={98}
                                            suffix="%"
                                            isVisible={isVisible}
                                            duration={1500}
                                        />
                                    </div>
                                    <p className="text-gray-200 text-xs md:text-sm font-medium leading-relaxed">
                                        Pengguna merasa terbantu
                                        <br />
                                        memahami informasi kesehatan.
                                    </p>
                                </div>

                                {/* Stat 4 */}
                                <div
                                    className={`text-center relative transition-all duration-700 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                                >
                                    <div className="text-white text-4xl md:text-5xl font-bold mb-3">
                                        <AnimatedCounter
                                            value={5}
                                            suffix="+"
                                            isVisible={isVisible}
                                            duration={1000}
                                        />
                                    </div>
                                    <p className="text-gray-200 text-xs md:text-sm font-medium leading-relaxed">
                                        Tahun berkomitmen dalam
                                        <br />
                                        penyebaran edukasi kesehatan digital.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
