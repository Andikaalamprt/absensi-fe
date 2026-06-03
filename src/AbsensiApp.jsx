import { useState, useEffect, useCallback } from "react"

const API = "http://localhost:3050/api"
const GMK_LOGO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAgEBLAEsAAD/4S1xRXhpZgAATU0AKgAAAAgADAEAAAMAAAABCL0AAAEBAAMAAAABCNgAAAECAAMAAAADAAAAngEGAAMAAAABAAIAAAESAAMAAAABAAEAAAEVAAMAAAABAAMAAAEaAAUA[...]

// Inject Bootstrap CDN once
const BSLink = () => (
  <>
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
    />
    <link
      rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
    />
    <style>{`
      :root {
        --hijau:      #16a34a;
        --hijau-muda: #22c55e;
        --hijau-bg:   #f0fdf4;
        --kuning:     #ca8a04;
        --kuning-muda:#facc15;
        --kuning-bg:  #fefce8;
        --putih:      #ffffff;
        --abu:        #f8fafc;
        --border:     #e2e8f0;
        --teks-muted: #64748b;
      }

      body { background: linear-gradient(135deg, #14532d 0%, #166534 60%, #facc15 100%); font-family: 'Segoe UI', sans-serif; min-height: 100vh; }

      /* Sidebar */
      .sidebar {
        width: 250px;
        min-height: 100vh;
        background: linear-gradient(160deg, #14532d 0%, #166534 60%, #15803d 100%);
        position: fixed;
        top: 0; left: 0;
        display: flex;
        flex-direction: column;
        z-index: 1040;
        transition: transform .3s ease;
      }
      .sidebar.collapsed { transform: translateX(-100%); }
      .sidebar-overlay {
        display: none;
        position: fixed; inset: 0;
        background: rgba(0,0,0,.5);
        z-index: 1039;
      }
      .sidebar-overlay.show { display: block; }
      .main-content {
        margin-left: 250px;
        min-height: 100vh;
        background: linear-gradient(135deg, #14532d 0%, #166534 60%, #facc15 100%);
        transition: margin .3s ease;
      }
      @media (max-width: 991px) {
        .sidebar { transform: translateX(-100%); }
        .sidebar.open { transform: translateX(0); }
        .main-content { margin-left: 0; }
      }

      .nav-link-sidebar {
        color: #bbf7d0;
        border-radius: 8px;
        padding: 10px 14px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 14px;
        transition: all .15s;
        border: none;
        background: none;
        width: 100%;
        text-align: left;
        text-decoration: none;
        cursor: pointer;
      }
      .nav-link-sidebar:hover { color: #fff; background: rgba(255,255,255,.12); }
      .nav-link-sidebar.active { color: #14532d; background: #facc15; font-weight: 600; }

      /* Cards */
      .stat-card { border-radius: 12px; border: none; }
      .stat-icon {
        width: 48px; height: 48px;
        border-radius: 12px;
        display: flex; align-items: center; justify-content: center;
        font-size: 22px;
      }

      /* Table */
      .table-hover tbody tr:hover { background: #f0fdf4; }
      .table th { font-size: 12px; text-transform: uppercase; letter-spacing: .5px; color: var(--teks-muted); font-weight: 600; }
      .table td { font-size: 14px; vertical-align: middle; }

      /* Badge status */
      .badge-hadir { background: #dcfce7; color: #16a34a; }
      .badge-alpha { background: #fee2e2; color: #dc2626; }
      .badge-izin  { background: #fefce8; color: #a16207; }
      .badge-sakit { background: #fff7ed; color: #c2410c; }

      /* QR box */
      .qr-box {
        width: 200px; height: 200px;
        border: 2px dashed #86efac;
        border-radius: 12px;
        display: flex; align-items: center; justify-content: center;
        font-family: monospace;
        font-size: 10px;
        word-break: break-all;
        padding: 12px;
        text-align: center;
        color: var(--teks-muted);
        background: #f0fdf4;
      }

      /* Timer */
      .timer-ring { font-size: 3rem; font-weight: 700; line-height: 1; }
      .timer-green  { color: #16a34a; }
      .timer-yellow { color: #ca8a04; }
      .timer-red    { color: #dc2626; }

      /* File drop zone */
      .drop-zone {
        border: 2px dashed #86efac;
        border-radius: 10px;
        padding: 28px;
        text-align: center;
        cursor: pointer;
        transition: border-color .2s;
        background: #f0fdf4;
      }
      .drop-zone:hover { border-color: #16a34a; }

      /* Topbar */
      .topbar {
        background: linear-gradient(135deg, rgba(20, 83, 45, 0.95) 0%, rgba(22, 101, 52, 0.95) 60%, rgba(250, 204, 21, 0.95) 100%);
        border-bottom: 2px solid #facc15;
        padding: 12px 24px;
        position: sticky; top: 0;
        z-index: 100;
      }

      /* Page Container */
      .page-container {
        background: linear-gradient(135deg, #14532d 0%, #166534 60%, #facc15 100%);
        min-height: 100vh;
      }

      /* Login */
      .login-bg {
        min-height: 100vh;
        background: linear-gradient(135deg, #14532d 0%, #166534 60%, #facc15 100%);
      }
      .login-card {
        border: none;
        border-radius: 16px;
        box-shadow: 0 20px 60px rgba(0,0,0,.3);
      }

      /* Page fade-in */
      .page-enter { animation: pageIn .3s ease both; }
      @keyframes pageIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }

      /* Custom color utilities */
      .btn-hijau {
        background: #16a34a; color: #fff; border: none;
        transition: background .15s;
      }
      .btn-hijau:hover { background: #15803d; color: #fff; }
      .btn-hijau:disabled { background: #86efac; color: #fff; cursor: not-allowed; }

      .btn-outline-hijau {
        background: transparent; color: #16a34a;
        border: 1.5px solid #16a34a;
        transition: all .15s;
      }
      .btn-outline-hijau:hover { background: #16a34a; color: #fff; }

      .bg-hijau { background: #16a34a !important; }
      .bg-hijau-soft { background: #dcfce7 !important; }
      .text-hijau { color: #16a34a !important; }
      .border-hijau { border-color: #16a34a !important; }

      .alert-kuning {
        background: #fefce8; border: 1px solid #facc15;
        color: #854d0e;
      }

      /* Topbar brand dot */
      .topbar-brand { color: #16a34a; font-weight: 700; }

      /* Scrollbar */
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
    `}</style>
  </>
)

// ── UTILS ─────────────────────────────────────────────────────────────
function fmtDate(d) {
  if (!d) return "-"
  return new Date(d).toLocaleString("id-ID", {
    day: "2-digit", month: "short", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  })
}
function fmtDateShort(d) {
  return new Date(d).toLocaleDateString("id-ID", { weekday: "long", day: "2-digit", month: "long", year: "numeric" })
}

async function apiFetch(path, opts = {}, token) {
  const headers = { "Content-Type": "application/json", ...(opts.headers || {}) }
  if (token) headers.Authorization = `Bearer ${token}`
  if (opts.body instanceof FormData) delete headers["Content-Type"]
  const res = await fetch(API + path, { ...opts, headers })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || "Request gagal")
  return data
}

// ── TOAST ─────────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([])
  const push = useCallback((msg, type = "info") => {
    const id = Date.now()
    setToasts(p => [...p, { id, msg, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500)
  }, [])
  return { toasts, push }
}

function ToastContainer({ toasts }) {
  const iconMap = { success: "check-circle-fill", error: "x-circle-fill", info: "info-circle-fill" }
  const colorMap = { success: "success", error: "danger", info: "warning" }
  return (
    <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
      {toasts.map(t => (
        <div key={t.id} className={`toast show align-items-center text-bg-${colorMap[t.type]} border-0 mb-2`}>
          <div className="d-flex">
            <div className="toast-body d-flex align-items-center gap-2">
              <i className={`bi bi-${iconMap[t.type]}`} />
              {t.msg}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// ── TOPBAR ────────────────────────────────────────────────────────────
function Topbar({ onToggle, title, user }) {
  return (
    <div className="topbar d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center gap-3">
        <button className="btn btn-sm btn-light d-lg-none" onClick={onToggle}>
          <i className="bi bi-list fs-5" />
        </button>
        <h6 className="mb-0 fw-semibold text-white">{title}</h6>
      </div>
      <div className="d-flex align-items-center gap-2">
        <div className="rounded-circle bg-hijau d-flex align-items-center justify-content-center text-white fw-bold"
          style={{ width: 34, height: 34, fontSize: 13 }}>
          {user?.username?.[0]?.toUpperCase()}
        </div>
        <span className="d-none d-sm-inline fw-semibold text-white" style={{ fontSize: 14 }}>{user?.username}</span>
      </div>
    </div>
  )
}

// ── SIDEBAR ───────────────────────────────────────────────────────────
function Sidebar({ user, page, setPage, onLogout, open, onClose }) {
  const isAdmin   = user.role_id === 1
  const isKetua   = user.role_id === 3
  const isSiswa   = user.role_id === 2

  const adminNavs = [
    { id: "dashboard", icon: "speedometer2",     label: "Dashboard" },
    { id: "semua-log", icon: "table",             label: "Semua Absensi" },
    { id: "hari-ini",  icon: "calendar-check",   label: "Hari Ini" },
  ]
  const siswaNavs = [
    { id: "qr",      icon: "qr-code-scan",       label: "QR Code Saya" },
    { id: "izin",    icon: "file-earmark-text",  label: "Izin / Sakit" },
    { id: "histori", icon: "clock-history",      label: "Histori" },
    { id: "profil",  icon: "person-circle",      label: "Profil & PIN" },
  ]
  const ketuaNavs = [
    { id: "ketua-hadir", icon: "person-check",     label: "Absen Hadir" },
    { id: "izin",        icon: "file-earmark-text", label: "Izin / Sakit" },
    { id: "histori",     icon: "clock-history",    label: "Histori" },
    { id: "profil",      icon: "person-circle",    label: "Profil & PIN" },
  ]

  const navs      = isAdmin ? adminNavs : isKetua ? ketuaNavs : siswaNavs
  const panelLabel = isAdmin ? "Admin Panel" : isKetua ? "Ketua Kelas" : "Siswa Panel"

  const handleNav = (id) => { setPage(id); onClose() }

  return (
    <>
      <div className={`sidebar-overlay ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        {/* Brand */}
        <div className="px-4 py-4 border-bottom border-secondary border-opacity-25">
          <div className="d-flex align-items-center gap-3">
            <img src={GMK_LOGO} alt="GMK" style={{ width: 44, height: 44, objectFit: "contain", borderRadius: 8 }} />
            <div>
              <div className="text-white fw-bold" style={{ fontSize: 16 }}>AbsensiApp</div>
              <div className="text-secondary" style={{ fontSize: 11 }}>{panelLabel}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-grow-1 px-3 py-3">
          <div className="text-secondary mb-2 px-2" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>
            Menu
          </div>
          {navs.map(n => (
            <button
              key={n.id}
              className={`nav-link-sidebar mb-1 ${page === n.id ? "active" : ""}`}
              onClick={() => handleNav(n.id)}
            >
              <i className={`bi bi-${n.icon}`} style={{ fontSize: 16 }} />
              {n.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-3 border-top border-secondary border-opacity-25">
          <div className="d-flex align-items-center gap-2 mb-3">
            <div className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold flex-shrink-0"
              style={{ width: 36, height: 36, fontSize: 13, background: "#facc15", color: "#14532d" }}>
              {user.username?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <div className="text-white fw-semibold text-truncate" style={{ fontSize: 13 }}>{user.username}</div>
              <div className="text-secondary" style={{ fontSize: 11 }}>{isAdmin ? "Administrator" : "Siswa"}</div>
            </div>
          </div>
          <button className="btn btn-outline-danger btn-sm w-100" onClick={onLogout}>
            <i className="bi bi-box-arrow-left me-2" />Keluar
          </button>
        </div>
      </aside>
    </>
  )
}

// ── STAT CARD ───────────────────────────────────────────────────────────
function StatCard({ label, value, icon, color, bg }) {
  return (
    <div className={`card stat-card shadow-sm h-100`}>
      <div className="card-body d-flex align-items-center gap-3">
        <div className="stat-icon" style={{ background: bg }}>
          <i className={`bi bi-${icon}`} style={{ color }} />
        </div>
        <div>
          <div className="text-muted" style={{ fontSize: 12, fontWeight: 600 }}>{label}</div>
          <div className="fw-bold" style={{ fontSize: 28, color, lineHeight: 1.2 }}>{value}</div>
        </div>
      </div>
    </div>
  )
}

// ── BADGE ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${status} rounded-pill px-3 py-1`} style={{ fontSize: 12, fontWeight: 600 }}>
      {status?.toUpperCase()}
    </span>
  )
}

// ── LOGIN ─────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: "", pin: "" })
  const [err, setErr] = useState("")
  const [loading, setLoading] = useState(false)

  const submit = async e => {
    e.preventDefault(); setErr(""); setLoading(true)
    try {
      const data = await apiFetch("/auth/login", { method: "POST", body: JSON.stringify(form) })
      onLogin(data.token, data.user)
    } catch (e) { setErr(e.message) } finally { setLoading(false) }
  }

  return (
    <div className="login-bg d-flex align-items-center justify-content-center p-3">
      <div style={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <div className="text-center mb-4">
          <img src={GMK_LOGO} alt="GMK" className="mb-3" style={{ width: 80, height: 80, objectFit: "contain" }} />
        </div>
        <h4 className="text-white fw-bold mb-1" style={{ textAlign: "center" }}>Absensi GEO MANDIRI KREASI</h4>
        <p className="text-secondary mb-0" style={{ fontSize: 14 }} />


        <div className="card login-card">
          <div className="card-body p-4">
            <h5 className="fw-bold mb-1">Selamat Datang</h5>
            <p className="text-muted mb-4" style={{ fontSize: 14 }}>Masuk ke akun kamu untuk melanjutkan</p>

            {err && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2" style={{ fontSize: 14 }}>
                <i className="bi bi-exclamation-triangle-fill" />
                {err}
              </div>
            )}

            <form onSubmit={submit}>
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Username</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-person text-muted" />
                  </span>
                  <input
                    type="text" className="form-control" placeholder="Masukkan username"
                    value={form.username}
                    onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold" style={{ fontSize: 13 }}>PIN (6 digit)</label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-lock text-muted" />
                  </span>
                  <input
                    type="password" className="form-control" placeholder="••••••"
                    maxLength={6}
                    value={form.pin}
                    onChange={e => setForm(p => ({ ...p, pin: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <button className="btn btn-hijau w-100 py-2 fw-semibold" disabled={loading}>
                {loading ? <><span className="spinner-border spinner-border-sm me-2" />Memuat...</> : "Masuk"}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center mt-4" style={{ fontSize: 12, color: "#e2e8f0", opacity: 0.95 }}>
          © 2026 Absensi · Absensi GEO MANDIRI KREASI
        </p>

      </div>
    </div>
  )
}

// ── ADMIN DASHBOARD ─────────────────────────────────────────────────────────
function AdminDashboard({ token, setPage }) {
  const [logs, setLogs] = useState([])
  const [today, setToday] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      apiFetch("/admin-only/log", {}, token),
      apiFetch("/admin-only/log-hari-ini", {}, token)
    ]).then(([all, td]) => {
      setLogs(all.data || [])
      setToday(td.data || [])
    }).finally(() => setLoading(false))
  }, [token])

  const hadir = today.filter(l => l.status === "hadir").length
  const izin  = today.filter(l => l.status === "izin").length
  const sakit = today.filter(l => l.status === "sakit").length
  const alpha = today.filter(l => l.status === "alpha").length

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">Dashboard</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>
            <i className="bi bi-calendar3 me-1" />
            {fmtDateShort(new Date())}
          </p>
        </div>

        {/* Stat Cards */}
        <div className="row g-3 mb-4">
          {[
            { label: "Hadir", value: loading ? "—" : hadir, icon: "person-check-fill", color: "#16a34a", bg: "#dcfce7" },
            { label: "Izin",  value: loading ? "—" : izin,  icon: "file-earmark-text-fill", color: "#ca8a04", bg: "#fefce8" },
            { label: "Sakit", value: loading ? "—" : sakit, icon: "bandaid-fill", color: "#ca8a04", bg: "#fef9c3" },
            { label: "Alpha", value: loading ? "—" : alpha, icon: "x-circle-fill", color: "#dc2626", bg: "#fee2e2" },
          ].map(s => (
            <div className="col-6 col-xl-3" key={s.label}>
              <StatCard {...s} />
            </div>
          ))}
        </div>

        {/* Log Terbaru */}
        <div className="card shadow-sm border-0">
          <div className="card-header bg-white d-flex align-items-center justify-content-between py-3">
            <h6 className="fw-bold mb-0"><i className="bi bi-clock-history me-2 text-hijau" />Log Terbaru</h6>
            <button className="btn btn-sm btn-outline-hijau" onClick={() => setPage("semua-log")}>
              Lihat Semua <i className="bi bi-arrow-right" />
            </button>
          </div>
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5 text-muted">
                <div className="spinner-border spinner-border-sm me-2" />Memuat data...
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Nama</th>
                      <th className="d-none d-md-table-cell">Jurusan</th>
                      <th className="d-none d-sm-table-cell">Waktu</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.slice(0, 8).map(l => (
                      <tr key={l.id}>
                        <td className="fw-semibold">{l.username}</td>
                        <td className="text-muted d-none d-md-table-cell">{l.nama_jurusan || "-"}</td>
                        <td className="text-muted d-none d-sm-table-cell" style={{ fontSize: 13 }}>{fmtDate(l.absen)}</td>
                        <td><StatusBadge status={l.status} /></td>
                      </tr>
                    ))}
                    {logs.length === 0 && (
                      <tr><td colSpan={4} className="text-center py-4 text-muted">Belum ada data</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── ADMIN LOG PAGE ──────────────────────────────────────────────────────────
function AdminLogPage({ token, todayOnly = false }) {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("")

  useEffect(() => {
    const path = todayOnly ? "/admin-only/log-hari-ini" : "/admin-only/log"
    apiFetch(path, {}, token)
      .then(d => setLogs(d.data || []))
      .finally(() => setLoading(false))
  }, [token, todayOnly])

  const filtered = logs.filter(l => {
    const matchSearch = !search ||
      l.username?.toLowerCase().includes(search.toLowerCase()) ||
      l.nama_jurusan?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !filterStatus || l.status === filterStatus
    return matchSearch && matchStatus
  })

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">{todayOnly ? "Absensi Hari Ini" : "Semua Absensi"}</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>
            {filtered.length} data ditemukan
          </p>
        </div>

        {/* Filter */}
        <div className="row g-2 mb-4">
          <div className="col-12 col-sm-7 col-md-8">
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search text-muted" />
              </span>
              <input
                type="text" className="form-control"
                placeholder="Cari nama atau jurusan..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-sm-5 col-md-4">
            <select className="form-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="">Semua Status</option>
              <option value="hadir">Hadir</option>
              <option value="izin">Izin</option>
              <option value="sakit">Sakit</option>
              <option value="alpha">Alpha</option>
            </select>
          </div>
        </div>

        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5 text-muted">
                <div className="spinner-border spinner-border-sm me-2" />Memuat data...
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Nama</th>
                      <th className="d-none d-lg-table-cell">No HP</th>
                      <th className="d-none d-md-table-cell">Jurusan</th>
                      <th className="d-none d-sm-table-cell">Waktu</th>
                      <th>Status</th>
                      <th className="d-none d-lg-table-cell">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(l => (
                      <tr key={l.id}>
                        <td className="fw-semibold">{l.username}</td>
                        <td className="text-muted d-none d-lg-table-cell" style={{ fontSize: 13 }}>{l.no_hp || "-"}</td>
                        <td className="text-muted d-none d-md-table-cell" style={{ fontSize: 13 }}>{l.nama_jurusan || "-"}</td>
                        <td className="text-muted d-none d-sm-table-cell" style={{ fontSize: 13 }}>{fmtDate(l.absen)}</td>
                        <td><StatusBadge status={l.status} /></td>
                        <td className="d-none d-lg-table-cell text-muted" style={{ fontSize: 13 }}>
                          {l.detail_keterangan || "-"}
                          {l.bukti_url && (
                            <a href={l.bukti_url} target="_blank" rel="noreferrer" className="ms-2 text-hijau">
                              <i className="bi bi-image" /> bukti
                            </a>
                          )}
                        </td>
                      </tr>
                    ))}
                    {filtered.length === 0 && (
                      <tr><td colSpan={6} className="text-center py-5 text-muted">
                        <i className="bi bi-inbox d-block fs-2 mb-2" />
                        Tidak ada data
                      </td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── QR PAGE ───────────────────────────────────────────────────────────
function QRPage({ token, push }) {
  const [qr, setQr] = useState(null)
  const [timer, setTimer] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!qr) return
    setTimer(15)
    const iv = setInterval(() => {
      setTimer(p => {
        if (p <= 1) { clearInterval(iv); setQr(null); return 0 }
        return p - 1
      })
    }, 1000)
    return () => clearInterval(iv)
  }, [qr])

  const generate = async () => {
    setLoading(true)
    try {
      const data = await apiFetch("/kode-qr/qr", {}, token)
      setQr(data.qr)
      push("QR berhasil dibuat!", "success")
    } catch (e) { push(e.message, "error") }
    finally { setLoading(false) }
  }

  const timerColor = timer > 10 ? "timer-green" : timer > 5 ? "timer-yellow" : "timer-red"

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">QR Code Saya</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>Tunjukkan QR ini ke admin untuk absen</p>
        </div>

        <div className="row g-4">
          {/* QR Card */}
          <div className="col-12 col-md-6 col-xl-5">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex flex-column align-items-center text-center p-4">
                <div className="d-flex align-items-center justify-content-center rounded-2 bg-hijau-soft mb-3"
                  style={{ width: 44, height: 44 }}>
                  <i className="bi bi-qr-code-scan text-hijau fs-4" />
                </div>
                <h6 className="fw-bold mb-4">QR Code Absensi</h6>

                <div className="qr-box mb-3">
                  {qr
                    ? <span style={{ lineHeight: 1.6 }}>{qr}</span>
                    : <div>
                        <i className="bi bi-qr-code d-block" style={{ fontSize: 48, opacity: .3 }} />
                        <span className="d-block mt-2" style={{ fontSize: 12 }}>Belum di-generate</span>
                      </div>
                  }
                </div>

                {qr ? (
                  <div className="mb-3">
                    <div className={`timer-ring ${timerColor}`}>{timer}s</div>
                    <div className="text-muted" style={{ fontSize: 13 }}>
                      <i className="bi bi-hourglass-split me-1" />QR expire dalam {timer} detik
                    </div>
                    {/* Progress bar */}
                    <div className="progress mt-2" style={{ height: 4, width: 200 }}>
                      <div
                        className={`progress-bar ${timer > 10 ? "bg-success" : timer > 5 ? "bg-warning" : "bg-danger"}`}
                        style={{ width: `${(timer / 15) * 100}%`, transition: "width 1s linear" }}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mb-3 text-muted" style={{ fontSize: 13 }}>
                    QR valid selama 15 detik setelah di-generate
                  </div>
                )}

                <button className="btn btn-hijau px-4" onClick={generate} disabled={loading}>
                  {loading
                    ? <><span className="spinner-border spinner-border-sm me-2" />Generating...</>
                    : <><i className={`bi bi-${qr ? "arrow-clockwise" : "plus-circle"} me-2`} />
                      {qr ? "Generate Ulang" : "Generate QR"}</>
                  }
                </button>
              </div>
            </div>
          </div>

          {/* Cara Absen */}
          <div className="col-12 col-md-6 col-xl-7">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-4"><i className="bi bi-info-circle me-2 text-hijau" />Cara Absen</h6>
                <div className="d-flex flex-column gap-4">
                  {[
                    { num: "1", icon: "qr-code-scan", title: "Generate QR Code", desc: "Klik tombol Generate QR di panel kiri", color: "primary" },
                    { num: "2", icon: "phone", title: "Tunjukkan ke Admin", desc: "Admin akan scan QR kamu menggunakan device-nya", color: "success" },
                    { num: "3", icon: "hourglass-split", title: "QR Valid 15 Detik", desc: "Pastikan admin scan sebelum timer habis", color: "warning" },
                    { num: "4", icon: "check2-circle", title: "Absensi Tercatat", desc: "Status 'hadir' langsung masuk ke sistem", color: "info" },
                  ].map(s => (
                    <div key={s.num} className="d-flex align-items-start gap-3">
                      <div className={`d-flex align-items-center justify-content-center rounded-3 bg-${s.color} bg-opacity-10 flex-shrink-0`}
                        style={{ width: 40, height: 40 }}>
                        <i className={`bi bi-${s.icon} text-${s.color}`} style={{ fontSize: 18 }} />
                      </div>
                      <div>
                        <div className="fw-semibold" style={{ fontSize: 14 }}>{s.title}</div>
                        <div className="text-muted" style={{ fontSize: 13 }}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── IZIN PAGE ───────────────────────────────────────────────────────────
function IzinPage({ token, push }) {
  const [form, setForm] = useState({ status: "izin", detail_keterangan: "" })
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const submit = async e => {
    e.preventDefault(); setLoading(true)
    try {
      const fd = new FormData()
      fd.append("status", form.status)
      if (form.detail_keterangan) fd.append("detail_keterangan", form.detail_keterangan)
      if (file) fd.append("bukti_keterangan", file)
      await apiFetch("/user-akses/izin", { method: "POST", body: fd }, token)
      push("Izin berhasil dikirim ke admin!", "success")
      setForm({ status: "izin", detail_keterangan: "" })
      setFile(null)
    } catch (e) { push(e.message, "error") }
    finally { setLoading(false) }
  }

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">Izin / Sakit</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>Isi formulir jika tidak bisa hadir hari ini</p>
        </div>

        <div className="row">
          <div className="col-12 col-lg-7 col-xl-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <form onSubmit={submit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Jenis Ketidakhadiran</label>
                    <div className="row g-2">
                      {["izin", "sakit"].map(s => (
                        <div className="col-6" key={s}>
                          <div
                            className={`p-3 rounded-3 border d-flex align-items-center gap-2 cursor-pointer ${form.status === s ? "border-hijau bg-hijau-soft" : "border-light-subtle"}`}
                            style={{ cursor: "pointer" }}
                            onClick={() => setForm(p => ({ ...p, status: s }))}
                          >
                            <i className={`bi bi-${s === "izin" ? "file-text" : "bandaid"} ${form.status === s ? "text-hijau" : "text-muted"}`} />
                            <span className={`fw-semibold text-capitalize ${form.status === s ? "text-hijau" : "text-muted"}`}>
                              {s}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Keterangan <span className="text-muted fw-normal">(opsional)</span></label>
                    <textarea
                      className="form-control" rows={4}
                      placeholder="Tulis alasan izin / sakit..."
                      value={form.detail_keterangan}
                      onChange={e => setForm(p => ({ ...p, detail_keterangan: e.target.value }))}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold" style={{ fontSize: 13 }}>Bukti <span className="text-muted fw-normal">(opsional)</span></label>
                    <label className="drop-zone d-block">
                      <input type="file" accept="image/*" className="d-none"
                        onChange={e => setFile(e.target.files[0])} />
                      {file ? (
                        <div className="text-success">
                          <i className="bi bi-file-earmark-image fs-3 d-block mb-2" />
                          <strong>{file.name}</strong>
                          <div className="text-muted" style={{ fontSize: 12 }}>Klik untuk ganti</div>
                        </div>
                      ) : (
                        <div className="text-muted">
                          <i className="bi bi-cloud-upload fs-3 d-block mb-2" />
                          <div>Klik untuk upload foto bukti</div>
                          <div style={{ fontSize: 12 }}>JPG, PNG • Max 5MB</div>
                        </div>
                      )}
                    </label>
                  </div>

                  <button className="btn btn-hijau w-100 py-2 fw-semibold" disabled={loading}>
                    {loading
                      ? <><span className="spinner-border spinner-border-sm me-2" />Mengirim...</>
                      : <><i className="bi bi-send me-2" />Kirim ke Admin</>}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="col-12 col-lg-5 col-xl-6 mt-4 mt-lg-0">
            <div className="card border-0 bg-warning bg-opacity-10">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3 text-warning"><i className="bi bi-exclamation-triangle me-2" />Perhatian</h6>
                <ul className="mb-0" style={{ fontSize: 14, paddingLeft: 18 }}>
                  <li className="mb-2">Pengajuan izin hanya bisa dilakukan <strong>1x per hari</strong></li>
                  <li className="mb-2">Pastikan mengisi keterangan dengan <strong>jelas dan jujur</strong></li>
                  <li className="mb-2">Upload bukti untuk memperkuat pengajuan izin/sakit</li>
                  <li>Setelah terkirim, data <strong>tidak bisa diedit</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── HISTORI PAGE ──────────────────────────────────────────────────────────
function HistoriPage({ token }) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiFetch("/user-akses/histori", {}, token)
      .then(d => setData(d.data || []))
      .finally(() => setLoading(false))
  }, [token])

  const hadir = data.filter(l => l.status === "hadir").length
  const izin  = data.filter(l => l.status === "izin").length
  const sakit = data.filter(l => l.status === "sakit").length
  const alpha = data.filter(l => l.status === "alpha").length
  const total = data.length
  const pct   = total ? Math.round((hadir / total) * 100) : 0

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">Histori Absensi</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>Rekap seluruh kehadiran kamu</p>
        </div>

        {/* Stat Cards */}
        <div className="row g-3 mb-4">
          {[
            { label: "Hadir",  value: hadir, icon: "person-check-fill",     color: "#16a34a", bg: "#dcfce7" },
            { label: "Izin",   value: izin,  icon: "file-earmark-text-fill", color: "#ca8a04", bg: "#fefce8" },
            { label: "Sakit",  value: sakit, icon: "bandaid-fill",           color: "#ca8a04", bg: "#fef9c3" },
            { label: "Alpha",  value: alpha, icon: "x-circle-fill",          color: "#dc2626", bg: "#fee2e2" },
          ].map(s => (
            <div className="col-6 col-xl-3" key={s.label}>
              <StatCard {...s} />
            </div>
          ))}
        </div>

        {/* Kehadiran pct */}
        {total > 0 && (
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="fw-semibold" style={{ fontSize: 14 }}>Persentase Kehadiran</span>
                <span className={`fw-bold ${pct >= 80 ? "text-success" : pct >= 60 ? "text-warning" : "text-danger"}`}>
                  {pct}%
                </span>
              </div>
              <div className="progress" style={{ height: 8 }}>
                <div
                  className={`progress-bar ${pct >= 80 ? "bg-success" : pct >= 60 ? "bg-warning" : "bg-danger"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="text-muted mt-1" style={{ fontSize: 12 }}>{hadir} dari {total} hari hadir</div>
            </div>
          </div>
        )}

        {/* List */}
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-5 text-muted">
                <div className="spinner-border spinner-border-sm me-2" />Memuat data...
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Tanggal & Waktu</th>
                      <th>Status</th>
                      <th className="d-none d-md-table-cell">Keterangan</th>
                      <th className="d-none d-sm-table-cell">Bukti</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map(l => (
                      <tr key={l.id}>
                        <td style={{ fontSize: 13 }}>{fmtDate(l.absen)}</td>
                        <td><StatusBadge status={l.status} /></td>
                        <td className="text-muted d-none d-md-table-cell" style={{ fontSize: 13 }}>
                          {l.detail_keterangan || (l.status === "hadir" ? "Tepat waktu" : "-")}
                        </td>
                        <td className="d-none d-sm-table-cell">
                          {l.bukti_keterangan ? (
                            <a href={`http://localhost:3050${l.bukti_keterangan}`} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-secondary">
                              <i className="bi bi-image" /> Lihat
                            </a>
                          ) : <span className="text-muted" style={{ fontSize: 13 }}>-</span>}
                        </td>
                      </tr>
                    ))}
                    {data.length === 0 && (
                      <tr><td colSpan={4} className="text-center py-5 text-muted">
                        <i className="bi bi-inbox d-block fs-2 mb-2" />
                        Belum ada riwayat absensi
                      </td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── PROFIL PAGE ────────────��─────────────────────────────────────────────
function ProfilPage({ token, user, push }) {
  const [form, setForm] = useState({ oldPin: "", newPin: "", confirmPin: "" })
  const [loading, setLoading] = useState(false)

  const submit = async e => {
    e.preventDefault()
    if (form.newPin !== form.confirmPin) { push("PIN baru tidak cocok", "error"); return }
    if (form.newPin.length !== 6) { push("PIN harus 6 digit", "error"); return }
    setLoading(true)
    try {
      await apiFetch("/auth/update-pin", {
        method: "PUT",
        body: JSON.stringify({ oldPin: form.oldPin, newPin: form.newPin })
      }, token)
      push("PIN berhasil diubah!", "success")
      setForm({ oldPin: "", newPin: "", confirmPin: "" })
    } catch (e) { push(e.message, "error") }
    finally { setLoading(false) }
  }

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">Profil & PIN</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>Kelola informasi akun kamu</p>
        </div>

        <div className="row g-4">
          {/* Info Akun */}
          <div className="col-12 col-md-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="text-center mb-4">
                  <div className="rounded-circle d-inline-flex align-items-center justify-content-center text-white fw-bold mb-3"
                    style={{ width: 72, height: 72, fontSize: 28, background: "linear-gradient(135deg, #16a34a, #facc15)" }}>
                    {user.username?.[0]?.toUpperCase()}
                  </div>
                  <h5 className="fw-bold mb-0">{user.username}</h5>
                  <span className={`badge ${user.role_id === 1 ? "bg-danger" : user.role_id === 3 ? "bg-warning text-dark" : "bg-success"} mt-1`}>
                    {user.role_id === 1 ? "Admin" : user.role_id === 3 ? "Ketua Kelas" : "Siswa"}
                  </span>
                </div>
                <hr />
                {[
                  { icon: "person", label: "Username", value: user.username },
                  { icon: "phone", label: "No HP", value: user.no_hp || "-" },
                  { icon: "mortarboard", label: "Jurusan", value: user.nama_jurusan || "-" },
                ].map(r => (
                  <div key={r.label} className="d-flex align-items-center gap-3 mb-3">
                    <div className="d-flex align-items-center justify-content-center rounded-2 bg-light flex-shrink-0"
                      style={{ width: 36, height: 36 }}>
                      <i className={`bi bi-${r.icon} text-muted`} />
                    </div>
                    <div>
                      <div className="text-muted" style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: .5, fontWeight: 600 }}>{r.label}</div>
                      <div className="fw-semibold" style={{ fontSize: 14 }}>{r.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Ganti PIN */}
          <div className="col-12 col-md-7">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3">
                <h6 className="fw-bold mb-0"><i className="bi bi-shield-lock me-2 text-hijau" />Ganti PIN</h6>
              </div>
              <div className="card-body p-4">
                <form onSubmit={submit}>
                  {[
                    { label: "PIN Lama", key: "oldPin", ph: "Masukkan PIN saat ini" },
                    { label: "PIN Baru", key: "newPin", ph: "6 digit angka" },
                    { label: "Konfirmasi PIN Baru", key: "confirmPin", ph: "Ulangi PIN baru" },
                  ].map(f => (
                    <div className="mb-3" key={f.key}>
                      <label className="form-label fw-semibold" style={{ fontSize: 13 }}>{f.label}</label>
                      <div className="input-group">
                        <span className="input-group-text bg-light"><i className="bi bi-lock text-muted" /></span>
                        <input
                          type="password" className="form-control"
                          placeholder={f.ph} maxLength={6}
                          value={form[f.key]}
                          onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                          required
                        />
                      </div>
                    </div>
                  ))}

                  <div className="alert alert-kuning d-flex gap-2 py-2 mb-3" style={{ fontSize: 13 }}>
                    <i className="bi bi-info-circle-fill flex-shrink-0 mt-1" />
                    PIN harus tepat 6 digit angka. Jangan bagikan PIN ke siapapun.
                  </div>

                  <button className="btn btn-hijau w-100 py-2 fw-semibold" disabled={loading}>
                    {loading
                      ? <><span className="spinner-border spinner-border-sm me-2" />Menyimpan...</>
                      : <><i className="bi bi-check2 me-2" />Simpan PIN Baru</>}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── KETUA HADIR PAGE ─────────────────────────────────────────────────────────
function KetuaHadirPage({ token, push }) {
  const [loading, setLoading]   = useState(false)
  const [sudahAbsen, setSudah]  = useState(false)

  const absen = async () => {
    setLoading(true)
    try {
      await apiFetch("/user-akses/ketua-hadir", { method: "POST" }, token)
      push("Absensi hadir berhasil dicatat!", "success")
      setSudah(true)
    } catch (e) {
      // kalau sudah absen hari ini, backend return 400
      if (e.message?.toLowerCase().includes("sudah absen")) setSudah(true)
      push(e.message, "error")
    } finally { setLoading(false) }
  }

  return (
    <div className="page-container">
      <div className="p-4 page-enter">
        <div className="mb-4">
          <h4 className="fw-bold mb-1 text-white">Absen Hadir</h4>
          <p className="text-white mb-0" style={{ fontSize: 14 }}>Ketua kelas absen langsung tanpa scan QR</p>
        </div>

        <div className="row">
          <div className="col-12 col-md-6 col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 text-center">
                <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                  style={{ width: 80, height: 80, background: sudahAbsen ? "#dcfce7" : "#fefce8" }}>
                  <i className={`bi bi-${sudahAbsen ? "check2-circle" : "person-check"} fs-1 ${sudahAbsen ? "text-success" : "text-hijau"}`} />
                </div>

                <h5 className="fw-bold mb-1">{sudahAbsen ? "Sudah Absen Hari Ini" : "Belum Absen"}</h5>
                <p className="text-muted mb-4" style={{ fontSize: 14 }}>
                  {sudahAbsen
                    ? "Kehadiran kamu hari ini sudah tercatat di sistem."
                    : "Klik tombol di bawah untuk mencatat kehadiran kamu hari ini."}
                </p>

                <p className="text-muted mb-4" style={{ fontSize: 13 }}>
                  <i className="bi bi-calendar3 me-1" />
                  {fmtDateShort(new Date())}
                </p>

                {!sudahAbsen && (
                  <button
                    className="btn btn-hijau btn-lg px-5 fw-semibold"
                    onClick={absen}
                    disabled={loading}
                  >
                    {loading
                      ? <><span className="spinner-border spinner-border-sm me-2" />Mencatat...</>
                      : <><i className="bi bi-check2-circle me-2" />Catat Hadir</>}
                  </button>
                )}

                {sudahAbsen && (
                  <div className="alert alert-success d-flex align-items-center gap-2 mb-0">
                    <i className="bi bi-check-circle-fill" />
                    <span style={{ fontSize: 14 }}>Kehadiran tercatat. Terima kasih!</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-7 mt-4 mt-md-0">
            <div className="card border-0 bg-hijau-soft">
              <div className="card-body p-4">
                <h6 className="fw-bold mb-3 text-hijau">
                  <i className="bi bi-info-circle me-2" />Info Ketua Kelas
                </h6>
                <ul className="mb-0" style={{ fontSize: 14, paddingLeft: 18 }}>
                  <li className="mb-2">Sebagai ketua kelas, kamu <strong>tidak perlu scan QR</strong> — cukup tekan tombol Catat Hadir</li>
                  <li className="mb-2">Absensi hanya bisa dilakukan <strong>1x per hari</strong></li>
                  <li className="mb-2">Jika tidak bisa hadir, gunakan menu <strong>Izin / Sakit</strong></li>
                  <li>Data absensi kamu bisa dilihat di menu <strong>Histori</strong></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── APP ROOT ───────────────────────────────────────────────────────────
const PAGE_TITLES = {
  dashboard: "Dashboard", "semua-log": "Semua Absensi", "hari-ini": "Absensi Hari Ini",
  qr: "QR Code Saya", izin: "Izin / Sakit", histori: "Histori Absensi", profil: "Profil & PIN",
  "ketua-hadir": "Absen Hadir"
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("abs_token") || null)
  const [user, setUser]   = useState(() => {
    try { return JSON.parse(localStorage.getItem("abs_user")) } catch { return null }
  })
  const [page, setPage]   = useState(() => {
    const u = JSON.parse(localStorage.getItem("abs_user") || "null")
    return u?.role_id === 1 ? "dashboard" : u?.role_id === 3 ? "ketua-hadir" : "qr"
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { toasts, push } = useToast()

  const handleLogin = (tok, usr) => {
    localStorage.setItem("abs_token", tok)
    localStorage.setItem("abs_user", JSON.stringify(usr))
    setToken(tok); setUser(usr)
    setPage(usr.role_id === 1 ? "dashboard" : usr.role_id === 3 ? "ketua-hadir" : "qr")
  }

  const handleLogout = () => {
    localStorage.removeItem("abs_token")
    localStorage.removeItem("abs_user")
    setToken(null); setUser(null)
  }

  return (
    <>
      <BSLink />
      <ToastContainer toasts={toasts} />

      {!token || !user ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <div className="d-flex">
          <Sidebar
            user={user} page={page} setPage={setPage}
            onLogout={handleLogout}
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          <div className="main-content w-100">
            <Topbar
              onToggle={() => setSidebarOpen(p => !p)}
              title={PAGE_TITLES[page] || ""}
              user={user}
            />

            {/* ADMIN */}
            {user.role_id === 1 && page === "dashboard" && <AdminDashboard token={token} setPage={setPage} />}
            {user.role_id === 1 && page === "semua-log" && <AdminLogPage token={token} />}
            {user.role_id === 1 && page === "hari-ini"  && <AdminLogPage token={token} todayOnly />}

            {/* SISWA (role 2) */}
            {user.role_id === 2 && page === "qr"      && <QRPage token={token} push={push} />}
            {user.role_id === 2 && page === "izin"    && <IzinPage token={token} push={push} />}
            {user.role_id === 2 && page === "histori" && <HistoriPage token={token} />}
            {user.role_id === 2 && page === "profil"  && <ProfilPage token={token} user={user} push={push} />}

            {/* KETUA KELAS (role 3) */}
            {user.role_id === 3 && page === "ketua-hadir" && <KetuaHadirPage token={token} push={push} />}
            {user.role_id === 3 && page === "izin"        && <IzinPage token={token} push={push} />}
            {user.role_id === 3 && page === "histori"     && <HistoriPage token={token} />}
            {user.role_id === 3 && page === "profil"      && <ProfilPage token={token} user={user} push={push} />}
          </div>
        </div>
      )}
    </>
  )
}
