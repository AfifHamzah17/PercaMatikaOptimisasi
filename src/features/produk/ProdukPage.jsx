//src/features/produk/ProdukPage.jsx
import { useApp } from "../../context/AppContext";
import InputDataModal from "../../components/modal/InputDataModal";
import { Upload } from "lucide-react";
import { useState } from "react";

export default function ProdukPage() {
  const { produkList, umkm } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const totalJam = produkList.reduce((s, p) => s + (p.waktu_jam || 0), 0);
  const totalJamLembur = Math.round(totalJam * 0.4);

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Manajemen Produk</h1>
          <p className="text-sm text-gray-500 mt-0.5">{umkm.nama} · {produkList.length} produk terdaftar</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-700">
          <Upload size={15} /> Import Data
        </button>
      </div>

      {/* Ringkasan cepat */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Total Produk</p>
          <p className="text-2xl font-bold text-gray-800">{produkList.length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Jam Reguler Total</p>
          <p className="text-2xl font-bold text-blue-700">{totalJam} jam</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Maks Lembur (est.)</p>
          <p className="text-2xl font-bold text-amber-700">{totalJamLembur} jam</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Kapasitas Tersisa</p>
          <p className="text-2xl font-bold text-gray-800">{umkm.Cr - totalJam} jam</p>
        </div>
      </div>

      {/* Tabel */}
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-3 text-left text-[10px] uppercase tracking-wider text-gray-500 font-semibold">#</th>
                <th className="px-4 py-3 text-left text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Nama Produk</th>
                <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Harga Jual</th>
                <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Waktu (jam)</th>
                <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Margin/jam</th>
                <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-gray-500 font-semibold">Lead Time</th>
              </tr>
            </thead>
            <tbody>
              {produkList.map((p, i) => (
                <tr key={p.nama} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{i + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{p.nama}</td>
                  <td className="px-4 py-3 text-right text-gray-600">Rp {p.harga_jual?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{p.waktu_jam}</td>
                  <td className="px-4 py-3 text-right text-gray-600">Rp {p.waktu_jam > 0 ? Math.round(p.harga_jual / p.waktu_jam).toLocaleString() : "-"}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{p.lead_time} hari</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-gray-400">Untuk mengedit atau menambah produk, gunakan tombol Import Data atau buka halaman Pengaturan.</p>

      <InputDataModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onRun={() => setModalOpen(false)} />
    </div>
  );
}