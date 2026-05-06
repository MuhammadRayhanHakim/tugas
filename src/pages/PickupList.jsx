import { useState } from "react";
import { Link } from "react-router-dom";

const DATA_PENGEPUL = [
  { id: "1", name: "Pengepul Bekasi Jaya", category: "Plastik" },
  { id: "2", name: "Eco Glass Center", category: "Kaca" },
  { id: "3", name: "Metal Recycle Cikarang", category: "Logam" },
];

export default function PickupList() {
  const [filter, setFilter] = useState("Semua");

  const filteredData =
    filter === "Semua"
      ? DATA_PENGEPUL
      : DATA_PENGEPUL.filter((item) => item.category === filter);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Daftar Pengepul Terdekat</h1>

      {/* State Management: Filter */}
      <select
        onChange={(e) => setFilter(e.target.value)}
        className="mb-6 p-2 border rounded"
      >
        <option value="Semua">Semua Kategori</option>
        <option value="Plastik">Plastik</option>
        <option value="Kaca">Kaca</option>
        <option value="Logam">Logam</option>
      </select>

      <div className="space-y-4">
        {filteredData.map((item) => (
          <Link
            to={`/pickups/${item.id}`}
            key={item.id}
            className="block p-4 border rounded hover:bg-gray-50"
          >
            <h3 className="font-bold">{item.name}</h3>
            <p className="text-sm text-gray-500">Menerima: {item.category}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
