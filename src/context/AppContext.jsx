//src/context/AppContext.jsx
import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

const DEFAULT_PRODUCTS = [
  { nama:"Sajadah", harga_jual:162500, biaya_material:35000, biaya_tk:15000, waktu_jam:2.5, ongkir_ekspres:15000, penalti_backorder:20000, lead_time:14 },
  { nama:"Selimut Quilting", harga_jual:192500, biaya_material:40000, biaya_tk:18000, waktu_jam:3.5, ongkir_ekspres:20000, penalti_backorder:25000, lead_time:8 },
  { nama:"Totebag", harga_jual:85000, biaya_material:20000, biaya_tk:10000, waktu_jam:1.0, ongkir_ekspres:8000, penalti_backorder:10000, lead_time:10 },
  { nama:"Pouch", harga_jual:45000, biaya_material:12000, biaya_tk:6000, waktu_jam:0.5, ongkir_ekspres:5000, penalti_backorder:5000, lead_time:5 },
  { nama:"Sarung Bantal", harga_jual:120000, biaya_material:25000, biaya_tk:12000, waktu_jam:1.5, ongkir_ekspres:10000, penalti_backorder:12000, lead_time:7 },
  { nama:"Taplak Meja", harga_jual:95000, biaya_material:22000, biaya_tk:11000, waktu_jam:1.2, ongkir_ekspres:9000, penalti_backorder:10000, lead_time:6 },
];

export function AppProvider({ children }) {
  const now = new Date();
  const [targetDate, setTargetDate] = useState(new Date(now.getFullYear(), now.getMonth() + 1, 1));
  const [umkm, setUmkm] = useState({ nama:"Bu Aminah, Medan", Cr:160, Co:200, cost_overtime_hr:25000 });
  const [produkList, setProdukList] = useState(DEFAULT_PRODUCTS);
  const [dashboardData, setDashboardData] = useState(null);
  return (
    <AppContext.Provider value={{ targetDate, setTargetDate, umkm, setUmkm, produkList, setProdukList, dashboardData, setDashboardData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}