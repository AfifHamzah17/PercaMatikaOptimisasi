import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Save, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import ConfirmModal from "../../components/modal/ConfirmModal";

const ic = "w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500";
const lb = "text-[11px] uppercase tracking-wider text-gray-500 font-semibold mb-1.5 block";

export default function PengaturanPage() {
  const { umkm, setUmkm, produkList, setProdukList } = useApp();
  const [deleteIdx, setDeleteIdx] = useState(null);

  const updateProduk = (idx, key, val) => {
    const next = [...produkList];
    next[idx] = { ...next[idx], [key]: key === "nama" ? val : Number(val) || 0 };
    setProdukList(next);
  };

  const confirmDelete = () => {
    setProdukList(produkList.filter((_, i) => i !== deleteIdx));
    setDeleteIdx(null);
    toast.success("Produk dihapus");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Pengaturan</h1>
          <p className="text-sm text-gray-500 mt-0.5">Atur parameter UMKM dan data produk</p>
        </div>
        <button onClick={() => toast.success("Parameter tersimpan")} className="flex items-center gap-2 bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-700"><Save size={15} /> Simpan</button>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h2 className="text-sm font-bold text-gray-700 mb-4">Parameter UMKM</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div><label className={lb}>Nama UMKM</label><input className={ic} value={umkm.nama} onChange={e => setUmkm({...umkm,nama:e.target.value})} /></div>
          <div><label className={lb}>Kapasitas Reguler (jam/bulan)</label><input type="number" className={ic} value={umkm.Cr} onChange={e => setUmkm({...umkm,Cr:+e.target.value})} /></div>
          <div><label className={lb}>Kapasitas Lembur (jam/bulan)</label><input type="number" className={ic} value={umkm.Co} onChange={e => setUmkm({...umkm,Co:+e.target.value})} /></div>
          <div><label className={lb}>Biaya Lembur/jam (Rp)</label><input type="number" className={ic} value={umkm.cost_overtime_hr} onChange={e => setUmkm({...umkm,cost_overtime_hr:+e.target.value})} /></div>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <h2 className="text-sm font-bold text-gray-700 mb-4">Data Produk ({produkList.length})</h2>
        <div className="space-y-4">
          {produkList.map((p, i) => (
            <div key={i} className="border border-gray-100 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-gray-800">{i + 1}. {p.nama}</p>
                <button onClick={() => setDeleteIdx(i)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {[
                  { key:"harga_jual", label:"Harga Jual" },
                  { key:"biaya_material", label:"Biaya Material" },
                  { key:"biaya_tk", label:"Biaya TK Reg" },
                  { key:"waktu_jam", label:"Waktu (jam)" },
                  { key:"ongkir_ekspres", label:"Ongkir Ekspres" },
                  { key:"penalti_backorder", label:"Penalti BO" },
                  { key:"lead_time", label:"Lead Time (hr)" },
                ].map(f => (
                  <div key={f.key}>
                    <label className="text-[10px] text-gray-500 block mb-1">{f.label}</label>
                    <input type="number" className="w-full px-2 py-1.5 text-sm border border-gray-200 rounded-lg" value={p[f.key]} onChange={e => updateProduk(i, f.key, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ConfirmModal
        isOpen={deleteIdx !== null}
        title="Hapus Produk"
        message={`Apakah Anda yakin ingin menghapus "${produkList[deleteIdx]?.nama}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteIdx(null)}
      />
    </div>
  );
}