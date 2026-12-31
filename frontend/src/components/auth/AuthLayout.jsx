import { Link } from "react-router-dom";
import "./AuthLayout.css";

function formatBibName(rawName) {
  const cleaned = (rawName || "").trim();
  if (!cleaned) return "[NAMA PELARI]";
  return cleaned.toUpperCase();
}

function formatBibEmail(rawEmail) {
  const cleaned = (rawEmail || "").trim();
  if (!cleaned) return "[EMAIL AKUN]";
  return cleaned.toLowerCase();
}

function AuthLayout({
  mode = "login",
  previewName = "",
  previewEmail = "",
  title,
  subtitle,
  children,
}) {
  const isRegister = mode === "register";

  return (
    <div className="wl-auth-shell">
      <a href="#main-content" className="wl-skip-link">
        Langsung ke formulir utama
      </a>

      {/* COLUMN 1 (FIRST IN DOM & VISUAL ORDER): WARM PAPER FORM PANEL */}
      <div className="wl-form-column">
        <header className="wl-form-topbar">
          <Link to="/" className="wl-wordmark">
            WEBLARI
          </Link>

          <nav className="wl-mode-switch" aria-label="Pilih halaman autentikasi">
            <Link
              to="/login"
              aria-current={!isRegister ? "page" : undefined}
              className={`wl-switch-tab ${!isRegister ? "is-active" : ""}`}
            >
              Masuk
            </Link>
            <Link
              to="/register"
              aria-current={isRegister ? "page" : undefined}
              className={`wl-switch-tab ${isRegister ? "is-active" : ""}`}
            >
              Daftar
            </Link>
          </nav>
        </header>

        <main id="main-content" className="wl-form-container" tabIndex={-1}>
          <div className="wl-form-header">
            <h1 className="wl-form-title">{title}</h1>
            <p className="wl-form-subtitle">{subtitle}</p>
          </div>

          {children}
        </main>

        <footer className="wl-form-footer">
          <Link to="/" className="wl-footer-link">
            Kembali ke Beranda
          </Link>
          <span>WebLari Portal Pelari</span>
        </footer>
      </div>

      {/* COLUMN 2: TRACK CARBON SHOWCASE & LIVE RUNNER PASS PREVIEW */}
      <aside
        className="wl-showcase"
        aria-label="Pratinjau kartu pelari dan fungsi akun"
      >
        {/* Identity Motif (R-07): 400m stadium curved lane geometry representing athletics track lanes */}
        <svg
          className="wl-track-lines"
          viewBox="0 0 640 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M680 110H360C188.792 110 50 248.792 50 420V480C50 651.208 188.792 790 360 790H680"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M680 165H360C219.167 165 105 279.167 105 420V480C105 620.833 219.167 735 360 735H680"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M680 220H360C249.543 220 160 309.543 160 420V480C160 590.457 249.543 680 360 680H680"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M680 275H360C279.919 275 215 339.919 215 420V480C215 560.081 279.919 625 360 625H680"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <line
            x1="360"
            y1="86"
            x2="360"
            y2="300"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <text x="372" y="145" fill="currentColor" className="wl-lane-num">
            L01
          </text>
          <text x="372" y="200" fill="currentColor" className="wl-lane-num">
            L02
          </text>
          <text x="372" y="255" fill="currentColor" className="wl-lane-num">
            L03
          </text>
        </svg>

        <div className="wl-showcase-content">
          <div className="wl-pitch">
            <h2 className="wl-pitch-headline">
              {isRegister ? (
                <>
                  KARTU PELARI
                  <br />
                  <span>SIAP DI GARIS START.</span>
                </>
              ) : (
                <>
                  SATU PROFIL UNTUK
                  <br />
                  <span>TIAP LINTASAN.</span>
                </>
              )}
            </h2>
            <p className="wl-pitch-copy">
              {isRegister
                ? "Ketik nama dan email Anda pada formulir untuk melihat pratinjau kartu identitas member WebLari yang terhubung ke setiap pendaftaran event."
                : "Masuk dengan email terdaftar untuk membuka kembali profil peserta, status registrasi lomba, dan riwayat partisipasi Anda."}
            </p>
          </div>

          {/* Interactive Runner Bib Card (Elevation shadow separates tactile pass from dark track canvas, R-12) */}
          <div className="wl-bib-card" aria-live="polite">
            <div className="wl-bib-holes" aria-hidden="true">
              <span />
              <span />
            </div>
            <div className="wl-bib-header">
              <span>WEBLARI RUNNER PASS</span>
              <span className="wl-bib-tag">PRATINJAU KARTU</span>
            </div>
            <div className="wl-bib-body">
              <div className="wl-bib-number-row">
                <span className="wl-bib-serial">WL-2026</span>
                <span className="wl-bib-tier">ROLE: MEMBER</span>
              </div>
              {isRegister ? (
                <p className="wl-bib-runner-name">
                  {formatBibName(previewName)}
                </p>
              ) : (
                <p className="wl-bib-runner-name">SESI CHECK-IN PELARI</p>
              )}
              <p className="wl-bib-runner-email">
                {formatBibEmail(previewEmail)}
              </p>
            </div>
            <div className="wl-bib-footer">
              <div>
                <span className="wl-bib-meta-label">STATUS PROFIL</span>
                <strong>
                  {isRegister
                    ? previewName.trim()
                      ? "SIAP DIDAFTARKAN"
                      : "MENUNGGU INPUT DATA"
                    : previewEmail.trim()
                      ? "SIAP DIVERIFIKASI"
                      : "MENUNGGU EMAIL AKUN"}
                </strong>
              </div>
              <div className="wl-bib-barcode" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>

          <ul className="wl-capability-list">
            <li>
              Profil pelari tersimpan otomatis sehingga pendaftaran kategori
              lomba berikutnya tidak perlu mengisi ulang identitas dasar.
            </li>
            <li>
              Satu akun terpusat untuk memeriksa status kepesertaan event dan
              mengelola sesi login Anda kapan saja.
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

export default AuthLayout;
