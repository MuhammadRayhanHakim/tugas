import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Rewards() {
  const [saldo, setSaldo] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedSaldo = localStorage.getItem("saldo");
    if (savedSaldo) {
      setSaldo(parseInt(savedSaldo));
    }
  }, []);

  const handleRedeem = (hargaVoucher) => {
    if (saldo >= hargaVoucher) {
      const saldoBaru = saldo - hargaVoucher;

      // 1. Update State Lokal
      setSaldo(saldoBaru);

      // 2. Simpan ke LocalStorage agar Dashboard terupdate
      localStorage.setItem("saldo", saldoBaru.toString());

      // 3. Tampilkan pesan sukses
      setIsSuccess(true);

      // 4. Otomatis kembali ke Dashboard setelah 2 detik
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } else {
      alert("Saldo Anda tidak cukup untuk menukar voucher ini.");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center text-green-700 hover:text-green-900 font-medium mb-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Kembali ke Dashboard
      </Link>

      <h1 className="text-2xl font-bold mb-6">Tukarkan Saldo SkinCycle</h1>

      {/* Tampilan Pesan Sukses */}
      {isSuccess && (
        <div className="mb-6 p-4 bg-blue-100 text-blue-800 border border-blue-200 rounded-lg animate-bounce">
          🎉 Berhasil! Voucher telah ditukarkan. Mengalihkan ke Dashboard...
        </div>
      )}

      <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-r-lg mb-8">
        <p className="text-gray-700">
          Saldo Anda:{" "}
          <span className="font-bold">Rp {saldo.toLocaleString("id-ID")}</span>
        </p>
      </div>

      <div className="border border-gray-300 rounded-xl overflow-hidden">
        <div className="p-6 flex justify-between items-center bg-white hover:bg-gray-50 transition-colors">
          <div>
            <h3 className="font-semibold text-gray-800">
              Voucer Belanja Skincare Organik
            </h3>
            <p className="text-sm text-gray-500 mt-1">Harga: Rp 10.000</p>
          </div>
          <button
            onClick={() => handleRedeem(10000)}
            className="text-green-600 font-bold hover:text-green-800 border border-green-600 px-4 py-1 rounded-lg hover:bg-green-50"
          >
            Tukar
          </button>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-4 italic">
        *Penukaran saldo akan langsung memotong saldo utama Anda.
      </p>
    </div>
  );
}
