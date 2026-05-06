import React from "react";
import { Head } from "@inertiajs/react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import HeroSection from "./Tentang/HeroSection";
import VisiMisi from "./Tentang/VisiMisi";
import MengapaKami from "./Tentang/MengapaKami";

const Tentang = () => {
    return (
        <>
            <Head title="Tentang Kami" />

            <div className="min-h-screen flex flex-col">
                <Navbar />

                <main className="flex-grow">
                    <HeroSection />

                    {/* Visi & Misi Edukasi Kesehatan */}
                    <VisiMisi />

                    {/* Mengapa Memilih Kami */}
                    <MengapaKami />
                </main>

                <Footer />
            </div>
        </>
    );
};

export default Tentang;
