import React, { useState } from "react";
import { Edit2, Trash2, Clock, Calendar, X, Upload } from "lucide-react";

export default function RecentArticles() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("add"); // "add" or "edit"
    const [isNewCategory, setIsNewCategory] = useState(false);

    const openModal = (mode) => {
        setModalMode(mode);
        setIsNewCategory(false);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setIsNewCategory(false);
    };

    // Data simulasi daftar artikel dengan isi yang disesuaikan referensi
    const articles = [
        {
            id: 1,
            title: "Jangan sepelekan ! 10 Penyebab campak yang di sepelekan",
            image: "/storage/images/berita1.jpg",
            author: "Dr. Anggun Farahdina",
            category: "Info Sedang Tren",
            uploadDate: "24 November 2024",
            status: "Dipublikasi",
        },
        {
            id: 2,
            title: "8 Cara Merawat Ginjal agar sehat dan cegah penyakit Ginjal",
            image: "/storage/images/berita2.jpg",
            author: "Dr. Anggun Farahdina",
            category: "Kesehatan Umum",
            uploadDate: "22 November 2024",
            status: "Dipublikasi",
        },
        {
            id: 3,
            title: "Tips Mencegah Diabetes Melitus untuk Hidup yang Lebih Sehat",
            image: "/storage/images/berita3.jpg",
            author: "Dr. Anggun Farahdina",
            category: "Gaya Hidup",
            uploadDate: "20 November 2024",
            status: "Draf",
        },
        {
            id: 4,
            title: "Tips dan Nutrisi Penting untuk Tulang Kuat dan Sehat",
            image: "/storage/images/berita4.jpg",
            author: "Dr. Anggun Farahdina",
            category: "Kesehatan Tulang",
            uploadDate: "18 November 2024",
            status: "Dipublikasi",
        },
    ];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden relative">
            {/* Header Area */}
            <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                        Kelola Artikel
                    </h3>
                    <p className="text-sm text-gray-500">
                        Upload, edit, dan hapus artikel pada platform Edukasi
                        Kesehatan.
                    </p>
                </div>
                <button
                    onClick={() => openModal("add")}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 text-sm font-semibold rounded-lg shadow transition flex items-center"
                >
                    <Upload className="w-4 h-4 mr-1.5" />
                    Upload Artikel
                </button>
            </div>

            {/* Table Area */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100 border-b border-gray-200">
                        <tr>
                            <th scope="col" className="px-6 py-4">
                                Info Artikel
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Kategori & Penulis
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Tanggal Upload
                            </th>
                            <th scope="col" className="px-6 py-4">
                                Status
                            </th>
                            <th scope="col" className="px-6 py-4 text-center">
                                Aksi Pendataan
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {articles.map((article) => (
                            <tr
                                key={article.id}
                                className="bg-white border-b hover:bg-gray-50 transition"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-16 h-12 rounded overflow-hidden shrink-0 bg-gray-100">
                                            <img
                                                src={article.image}
                                                alt={article.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div
                                            className="block w-48 lg:w-48 font-medium text-gray-900 truncate"
                                            title={article.title}
                                        >
                                            {article.title}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="text-gray-900 font-semibold text-xs mb-1">
                                            {article.category}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {article.author}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center text-gray-600 whitespace-nowrap">
                                        <Calendar className="w-3.5 h-3.5 mr-1.5" />
                                        {article.uploadDate}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {article.status === "Dipublikasi" ? (
                                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
                                            Dipublikasi
                                        </span>
                                    ) : (
                                        <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap">
                                            Draf
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4 flex justify-center gap-3">
                                    <button
                                        onClick={() => openModal("edit")}
                                        className="text-blue-600 hover:text-white p-2 rounded-md hover:bg-blue-500 transition-colors border border-blue-500"
                                        title="Edit Artikel"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button
                                        className="text-red-500 hover:text-white p-2 rounded-md hover:bg-red-500 transition-colors border border-red-500"
                                        title="Hapus Artikel"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
                <span>Menampilkan 1 sampai 4 dari 84 artikel</span>
                <div className="flex gap-1">
                    <button
                        className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
                        disabled
                    >
                        Sebelumnya
                    </button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50">
                        Selanjutnya
                    </button>
                </div>
            </div>

            {/* Upload/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">
                                    {modalMode === "add"
                                        ? "Upload Artikel Baru"
                                        : "Edit Artikel"}
                                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                                    {modalMode === "add"
                                        ? "Lengkapi form berikut untuk mempublikasikan konten."
                                        : "Lakukan perubahan pada form dan simpan untuk memperbarui konten."}
                                </p>
                            </div>
                            <button
                                onClick={closeModal}
                                className="text-gray-400 hover:bg-gray-200 hover:text-gray-600 p-2 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto flex-1">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Left Column */}
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Judul Artikel
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all outline-none"
                                                placeholder="Contoh: Pentingnya Hidup Sehat..."
                                                defaultValue={
                                                    modalMode === "edit"
                                                        ? "Jangan sepelekan ! 10 Penyebab campak yang di sepelekan"
                                                        : ""
                                                }
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Kategori
                                                </label>
                                                {isNewCategory ? (
                                                    <div className="flex items-center gap-2">
                                                        <input
                                                            type="text"
                                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-gray-700"
                                                            placeholder="Nama kategori baru..."
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setIsNewCategory(
                                                                    false,
                                                                )
                                                            }
                                                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
                                                            title="Batal tambah kategori"
                                                        >
                                                            <X className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <select
                                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-gray-700"
                                                        defaultValue={
                                                            modalMode === "edit"
                                                                ? "Info Sedang Tren"
                                                                : ""
                                                        }
                                                        onChange={(e) => {
                                                            if (
                                                                e.target
                                                                    .value ===
                                                                "new"
                                                            ) {
                                                                setIsNewCategory(
                                                                    true,
                                                                );
                                                                e.target.value =
                                                                    "";
                                                            }
                                                        }}
                                                    >
                                                        <option
                                                            value=""
                                                            disabled
                                                        >
                                                            Pilih Kategori
                                                        </option>
                                                        <option value="Info Sedang Tren">
                                                            Info Sedang Tren
                                                        </option>
                                                        <option value="Kesehatan Umum">
                                                            Kesehatan Umum
                                                        </option>
                                                        <option value="Gaya Hidup">
                                                            Gaya Hidup
                                                        </option>
                                                        <option value="Kesehatan Tulang">
                                                            Kesehatan Tulang
                                                        </option>
                                                        <option
                                                            value="new"
                                                            className="font-semibold text-green-600"
                                                        >
                                                            + Tambah Kategori
                                                            Baru
                                                        </option>
                                                    </select>
                                                )}
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Status
                                                </label>
                                                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-gray-700">
                                                    <option>Dipublikasi</option>
                                                    <option>Draf</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Penulis / Author
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all outline-none"
                                                placeholder="Nama Penulis"
                                                defaultValue={
                                                    modalMode === "edit"
                                                        ? "Dr. Anggun Farahdina"
                                                        : "Admin"
                                                }
                                            />
                                        </div>
                                    </div>

                                    {/* Right Column */}
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Gambar Thumbnail
                                        </label>
                                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center text-center h-[212px] bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
                                            {modalMode === "edit" ? (
                                                <div className="relative w-full h-full rounded-lg overflow-hidden">
                                                    <img
                                                        src="/storage/images/berita1.jpg"
                                                        alt="Preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white font-medium">
                                                        Ubah Gambar
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3">
                                                        <Upload className="w-6 h-6 text-green-500" />
                                                    </div>
                                                    <p className="text-sm text-gray-600 font-medium">
                                                        Klik atau seret file
                                                        gambar kesini
                                                    </p>
                                                    <p className="text-xs text-gray-400 mt-1">
                                                        PNG, JPG, JPEG (Max.
                                                        2MB)
                                                    </p>
                                                </>
                                            )}
                                            <input
                                                type="file"
                                                className="hidden"
                                                accept="image/*"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Full Width Column */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Isi Artikel
                                    </label>
                                    <textarea
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all outline-none resize-none"
                                        placeholder="Ketik isi artikel disini..."
                                        defaultValue={
                                            modalMode === "edit"
                                                ? "Campak merupakan penyakit infeksi virus yang sangat menular. Penyakit ini sering diabaikan padahal dampaknya bisa sangat berbahaya..."
                                                : ""
                                        }
                                    ></textarea>
                                </div>
                            </form>
                        </div>

                        {/* Modal Footer */}
                        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={closeModal}
                                className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Batal
                            </button>
                            <button className="px-5 py-2.5 text-sm font-semibold text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors shadow-sm flex items-center">
                                {modalMode === "add"
                                    ? "Upload & Publikasi"
                                    : "Simpan Perubahan"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
