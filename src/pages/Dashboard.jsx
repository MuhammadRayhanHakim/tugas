import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  // 1. Inisialisasi state saldo
  const [saldo, setSaldo] = useState(50000);

  useEffect(() => {
    // 2. Mengambil saldo terbaru dari localStorage saat halaman Dashboard dibuka
    // Jika belum ada data di storage, gunakan nilai default 50000
    const savedSaldo = localStorage.getItem("saldo");
    if (savedSaldo) {
      setSaldo(parseInt(savedSaldo));
    } else {
      // Set default ke localStorage jika aplikasi baru pertama kali dijalankan
      localStorage.setItem("saldo", "50000");
    }
  }, []);

  return (
    <div className="p-8">
      {/* Header Tema SkinCycle */}
      <h1 className="text-2xl font-bold text-green-700">SkinCycle Dashboard</h1>

      {/* Kartu Informasi Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="p-4 bg-green-100 rounded-lg border border-green-200">
          <p className="text-sm text-green-800 font-medium">
            Total Sampah Terkumpul
          </p>
          <h2 className="text-2xl font-bold text-gray-800">12.5 Kg</h2>
        </div>

        <div className="p-4 bg-blue-100 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800 font-medium">Saldo Saat Ini</p>
          {/* 3. Menampilkan saldo secara dinamis dengan format rupiah */}
          <h2 className="text-2xl font-bold text-gray-800">
            Rp {saldo.toLocaleString("id-ID")}
          </h2>
        </div>
      </div>

      {/* Tombol Navigasi yang Berfungsi */}
      <Link
        to="/pickups"
        className="inline-block mt-6 bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 transition-all shadow-md"
      >
        Mulai Daur Ulang
      </Link>

      {/* Tombol Menuju Halaman Rewards */}
      <Link
        to="/rewards"
        className="inline-block ml-4 bg-yellow-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-yellow-600 transition-all shadow-md"
      >
        Lihat Hadiah
      </Link>
    </div>
  );
}
