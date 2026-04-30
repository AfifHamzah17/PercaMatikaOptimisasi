// src/features/dashboard/dashboard-presenter.jsx
/**
 * Dashboard Presenter — jembatan antara Model dan View.
 *
 * Tidak ada logika bisnis di sini.
 * Hanya: panggil useDashboardModel() → render DashboardView.
 */

import { useEffect, useRef } from "react";
import { useDashboardModel } from "./dashboard-model";
import DashboardView from "./dashboard-view";

export default function DashboardPresenter() {
  const { data, isLoading, error, runOptimization } = useDashboardModel();

  // Jalankan otomatis saat pertama mount
  const hasRun = useRef(false);
  useEffect(() => {
    if (!hasRun.current) {
      hasRun.current = true;
      runOptimization();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <DashboardView
      isLoading={isLoading}
      error={error}
      data={data}
      onRefresh={runOptimization}
    />
  );
}