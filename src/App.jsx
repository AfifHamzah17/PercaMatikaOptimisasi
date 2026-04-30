//src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import DashboardPresenter from "./features/dashboard/dashboard-presenter";
import PengaturanPage from "./features/pengaturan/PengaturanPage";
import ProdukPage from "./features/produk/ProdukPage";
import BantuanPage from "./features/bantuan/BantuanPage";

function Placeholder({ title }) {
  return <div className="flex items-center justify-center py-24"><p className="text-gray-400 text-sm">{title} — segera hadir</p></div>;
}

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<DashboardPresenter />} />
        <Route path="/pengaturan" element={<PengaturanPage />} />
        <Route path="/produk" element={<ProdukPage />} />
        <Route path="/bantuan" element={<BantuanPage />} />
        <Route path="/analitik" element={<Placeholder title="Analitik" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  );
}