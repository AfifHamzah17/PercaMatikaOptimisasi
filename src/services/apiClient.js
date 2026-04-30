// src/services/apiClient.js
const BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8080";

// ── Low-level fetch helper ────────────────────────────────────────────
async function _request(method, path, body = null, signal = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" },
    ...(signal ? { signal } : {}),
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}/api${path}`, options);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg = data?.error ?? `HTTP ${res.status}: ${res.statusText}`;
    const short = msg.length > 150 ? msg.substring(0, 150) + "…" : msg;
    throw new Error(short);
  }
  return data;
}

// ─────────────────────────────────────────────────────────────────────
// GET /api/params
// Ambil param_produk, param_umkm, produk_list dari backend.
// ─────────────────────────────────────────────────────────────────────
export async function fetchParams() {
  return _request("GET", "/params");
}

// ─────────────────────────────────────────────────────────────────────
// GET /api/result
// Load tssp_output.json terakhir (tanpa re-run optimasi).
// Throws jika belum pernah hitung (404).
// ─────────────────────────────────────────────────────────────────────
export async function fetchLastResult() {
  return _request("GET", "/result");
}

// ─────────────────────────────────────────────────────────────────────
// POST /api/hitung  ← ENDPOINT UTAMA
// Full pipeline: forecast → skenario → TSSP → VSS/VPI.
// Dipanggil tombol "Hitung" di dashboard.
//
// @param {string} bulanTarget  "YYYY-MM"  misal "2025-03"
// @param {number[]} [probs]    opsional — probabilitas per skenario
// ─────────────────────────────────────────────────────────────────────
export async function runHitung(bulanTarget, probs = null) {
  const body = { bulan_target: bulanTarget };
  if (probs) body.probs = probs;
  return _request("POST", "/hitung", body);
}

// ─────────────────────────────────────────────────────────────────────
// POST /api/optimize  (standalone — debug / custom scenario)
// ─────────────────────────────────────────────────────────────────────
export async function runOptimize(demandMatrix, probs, signal = null) {
  return _request("POST", "/optimize", { demand_matrix: demandMatrix, probs }, signal);
}

// ─────────────────────────────────────────────────────────────────────
// POST /api/benchmark  (VSS/VPI standalone)
// ─────────────────────────────────────────────────────────────────────
export async function runBenchmark(demandMatrix, probs) {
  return _request("POST", "/benchmark", { demand_matrix: demandMatrix, probs });
}

// ─────────────────────────────────────────────────────────────────────
// LEGACY class-based client — kept for backward compatibility
// (dashboard-model.js lama mungkin masih pakai apiClient.postOptimize)
// ─────────────────────────────────────────────────────────────────────
class ApiClient {
  constructor(base) { this.base = base; }

  async postOptimize(payload, signal) {
    // Kalau payload punya bulan_target, pakai /hitung (full pipeline)
    if (payload?.bulan_target) {
      return _request("POST", "/hitung", payload, signal);
    }
    // Fallback ke /optimize (demand_matrix manual)
    return _request("POST", "/optimize", payload, signal);
  }
}

export const apiClient = new ApiClient(BASE_URL);