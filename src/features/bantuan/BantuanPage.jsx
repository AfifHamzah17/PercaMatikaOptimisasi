import { useApp } from "../../context/AppContext";
import { Info, FileDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import InputDataModal from "../../components/modal/InputDataModal";

export default function BantuanPage() {
  const { umkm, produkList } = useApp();
  const [modalOpen, setModalOpen] = useState(false);

  const totalJam = produkList.reduce((s, p) => s + (p.waktu_jam || 0), 0);

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-bold text-gray-800">Bantuan & Profil</h1>
        <p className="text-sm text-gray-500 mt-0.5">Informasi sistem dan profil UMKM</p>
      </div>

      {/* Profil UMKM */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2"><Info size={16} className="text-blue-600" /> Profil UMKM</h2>
        <div className="grid grid-cols-2 gap-4">
          <div><p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Nama UMKM</p><p className="text-sm text-gray-800 font-medium">{umkm.nama}</p></div>
          <div><p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Kontak</p><p className="text-sm text-gray-800">admin@percamatika.id</p></div>
          <div><p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Kapasitas Reguler</p><p className="text-sm text-gray-800 font-medium">{umkm.Cr} jam/bulan</p></div>
          <div><p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Kapasitas Lembur</p><p className="text-sm text-gray-800 font-medium">{umkm.Co} jam/bulan</p></div>
          <div><p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Biaya Lembur/jam</p><p className="text-sm text-gray-800 font-medium">Rp {umkm.cost_overtime_hr.toLocaleString()}</p></div>
          <div><p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Total Jam Terpakai</p><p className="text-sm text-gray-800 font-medium">{totalJam} jam ({Math.round(totalJam/umkm.Cr*100)}%)</p></div>
        </div>
        <div className="mt-4 flex gap-3">
          <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-700"><FileDown size={15} /> Import Data Baru</button>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2"><Info size={16} className="text-blue-600" /> Pertanyaan Umum</h2>
        <div className="divide-y divide-gray-100">
          {[
            { q:"Apa itu PercaMatika?", a:"Sistem optimasi produksi berbasis Two-Stage Stochastic Programming dengan Progressive Hedging Algorithm (TSSP-PHA) yang dirancang khusus untuk UMKM konveksi (patchwork)." },
            { q:"Apa bedanya dengan forecasting biasa?", a:"Forecasting hanya memprediksi permintaan. PercaMatika tidak hanya memprediksi, tapi mengoptimasi keputusan produksi — berapa unit tiap produk, kapan lembur, kapan pesan bahan — dengan mempertimbangkan semua skenario sekaligus." },
            { q:"Mengapa angka produksi berbeda dari forecast?", a:"Karena optimizer memutuskan untuk tidak memproduksi semua yang diminta jika kapasitas lebih baik dialokasikan ke produk lain dengan margin lebih tinggi per jam." },
            { q:"Apa itu x_j, y_js, e_js, b_js?", a:"Variabel keputusan matematis: x_j = produksi reguler, y_js = tambahan lembur, e_js = pengadaan ekspres, b_js = backorder diterima. Ditampilkan kecil di kartu produk sebagai referensi akademis." },
            { q:"Data dari mana?", a:"Saat ini menggunakan dataset contoh. Kedepannya, data diambil dari penjualan historis UMKM, diproses oleh LSTM, lalu dioptimasi oleh TSSP engine." },
            { q:"Bagaimana cara mengubah data?", a:"Klik tombol 'Input Data' di dashboard untuk mengubah produk via form atau upload Excel template." },
          ].map((item, i) => (
            <details key={i} className="group">
              <summary className="flex items-center justify-between py-3 cursor-pointer text-sm text-gray-700 hover:text-gray-900">
                <span className="font-medium">{item.q}</span>
                <span className="text-xs text-gray-400 group-open:hidden">▼</span>
              </summary>
              <p className="pb-3 text-sm text-gray-500 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      {/* Versi */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-sm font-bold text-gray-700 mb-3">Versi Sistem</h2>
        <div className="grid grid-cols-2 gap-3 text-xs text-gray-500">
          <div>Frontend: React + Tailwind CSS + Vite</div>
          <div>Backend: Python + Flask + PuLP</div>
          <div>Engine: TSSP-PHA Solver</div>
          <div>Forecasting: LSTM</div>
          <div>Report: @react-pdf/renderer</div>
          <div>Excel: ExcelJS</div>
          <div>Version: 1.0.0 (Proof of Concept)</div>
        </div>
      </div>

      <InputDataModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onRun={() => setModalOpen(false)} />
    </div>
  );
}