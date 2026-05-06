import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function PickupDetail() {
  const { id } = useParams();
  const navigate = useNavigate(); // Hook untuk pindah halaman
  const [status, setStatus] = useState("Dalam Karung");

  const handleDrop = () => {
    setStatus("Sudah di-Drop");

    // Ambil saldo lama, tambah 5000, lalu simpan kembali
    const currentSaldo = parseInt(localStorage.getItem("saldo") || "50000");
    const newSaldo = currentSaldo + 5000;
    localStorage.setItem("saldo", newSaldo.toString());

    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Detail Transaksi #{id}</h1>

      <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
        <p className="mb-2">
          Status: <span className="font-bold text-green-600">{status}</span>
        </p>

        {status === "Dalam Karung" ? (
          <button
            onClick={handleDrop}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Drop Sampah Sekarang
          </button>
        ) : (
          <div className="text-gray-600 animate-pulse">
            Selamat! Saldo sebesar Rp 5.000 telah ditambahkan.
            <p className="text-sm mt-2 italic">
              Mengalihkan ke Dashboard dalam 2 detik...
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
