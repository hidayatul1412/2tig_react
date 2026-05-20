import React from 'react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="text-center">
        {/* Teks 404 */}
        <h1 className="text-9xl font-extrabold text-blue-600 tracking-widest">
          404
        </h1>
        
        {/* Label Background */}
        <div className="bg-blue-600 text-white px-2 text-sm rounded rotate-12 absolute shadow-sm">
          Page Not Found
        </div>

        {/* Pesan Error */}
        <h2 className="mt-8 text-2xl md:text-3xl font-bold text-gray-800">
          Oops! Halaman tidak ditemukan.
        </h2>
        
        <p className="mt-4 text-gray-500 max-w-md mx-auto">
          Maaf, halaman yang Anda cari mungkin telah dihapus, diubah namanya, atau memang tidak pernah ada.
        </p>

        {/* Tombol Kembali */}
        <div className="mt-8">
          <a
            href="/"
            className="inline-block px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            Kembali ke Beranda
          </a>
        </div>
      </div>
    </div>
  );
}