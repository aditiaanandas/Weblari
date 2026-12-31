import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import SiteHeader from '../../components/layout/SiteHeader';
import './RoutinePage.css';

const ROUTINE_SCHEMA = [
  { label: 'Hari & Jam', value: '[BELUM DIJADWALKAN]' },
  { label: 'Titik Kumpul', value: '[MENUNGGU DATA ADMIN]' },
  { label: 'Target Pace', value: '[BELUM DITENTUKAN]' },
  { label: 'Catatan', value: '[OPSIONAL DARI PENGURUS]' },
  { label: 'Pendaftaran', value: 'Tidak perlu form daftar' },
];

const JOIN_STEPS = [
  {
    index: '01',
    title: 'Cek jadwal aktif',
    detail: 'Lihat hari, jam kumpul, titik lokasi, dan perkiraan ritme lari yang dibagikan pengurus di papan jadwal.',
  },
  {
    index: '02',
    title: 'Datang langsung',
    detail: 'Tidak perlu mengisi formulir registrasi atau membuat tiket. Cukup hadir di titik kumpul sesuai jadwal.',
  },
  {
    index: '03',
    title: 'Lari bersama',
    detail: 'Ikuti pemanasan singkat di lokasi dan sesuaikan kelompok lari dengan ritme yang paling nyaman untuk Anda.',
  },
];

function RoutinePage() {
  const shellRef = useRef(null);

  useScrollReveal(shellRef);

  return (
    <div ref={shellRef} className="wl-routine-page-shell">
      <a href="#main-content" className="wl-skip-link">
        Langsung ke papan jadwal rutinan
      </a>

      <SiteHeader />

      <main id="main-content" className="wl-routine-page-main" tabIndex={-1}>
        <div className="wl-routine-page-header">
          <div>
            <Link to="/" className="wl-routine-page-back">
              Kembali ke Beranda
            </Link>
            <h1 className="wl-routine-page-title" data-reveal="wipe">
              Jadwal rutinan
            </h1>
            <p className="wl-section-lead">
              Papan jadwal lari mingguan komunitas tanpa form pendaftaran. Pengurus cukup membagikan jadwal agar siapa pun dapat langsung bergabung di lokasi.
            </p>
          </div>
          <p className="wl-gallery-note">
            Status saat ini: papan jadwal belum terhubung ke API backend. Setiap jadwal aktif dari panel admin akan otomatis tampil di sini.
          </p>
        </div>

        <section aria-labelledby="routine-board-heading" className="wl-routine-page-board" data-reveal="row">
          <div className="wl-routine-page-board-head">
            <div>
              <p className="wl-empty-kicker">[BELUM ADA JADWAL RUTINAN]</p>
              <h2 id="routine-board-heading" className="wl-routine-board-title">
                Papan jadwal mingguan (mode baca saja)
              </h2>
            </div>
            <span className="wl-routine-mode-tag">TANPA FORM DAFTAR</span>
          </div>

          <dl className="wl-routine-page-dl">
            {ROUTINE_SCHEMA.map((item, idx) => (
              <div
                key={item.label}
                className="wl-routine-page-row"
                data-reveal="row"
                style={{ '--stagger-i': idx }}
              >
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="join-routine-heading" className="wl-routine-how">
          <div className="wl-routine-how-head">
            <h2 id="join-routine-heading" className="wl-section-title" data-reveal="wipe">
              Cara ikut sesi rutinan
            </h2>
            <p className="wl-section-lead">
              Dirancang sesederhana mungkin agar lari mingguan tidak tertahan proses registrasi.
            </p>
          </div>

          <div className="wl-routine-how-grid">
            {JOIN_STEPS.map((step, idx) => (
              <article
                key={step.index}
                className="wl-routine-how-item"
                data-reveal="row"
                style={{ '--stagger-i': idx }}
              >
                <span className="wl-routine-how-num" aria-hidden="true">
                  {step.index}
                </span>
                <h3 className="wl-routine-how-title">{step.title}</h3>
                <p className="wl-routine-how-detail">{step.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wl-routine-cta-band" aria-labelledby="routine-cta-heading">
          <div className="wl-routine-cta-copy">
            <h2 id="routine-cta-heading" className="wl-routine-cta-title" data-reveal="wipe">
              Cari event dengan catatan pre sampai post running?
            </h2>
            <p className="wl-routine-cta-desc">
              Untuk kegiatan khusus di luar jadwal mingguan, buka halaman Event. Anda juga dapat meninjau dokumentasi suasana lari di halaman Galeri.
            </p>
          </div>
          <div className="wl-routine-cta-actions">
            <Link to="/event" className="wl-home-btn is-volt is-large">
              <span>Lihat Halaman Event</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/galeri" className="wl-home-btn is-ghost-dark is-large">
              Buka Galeri
            </Link>
          </div>
        </section>
      </main>

      <footer className="wl-guest-footer">
        <span className="wl-footer-brand">WEBLARI</span>
        <div className="wl-footer-links">
          <Link to="/">Beranda</Link>
          <Link to="/event">Event</Link>
          <Link to="/rutinan">Rutinan</Link>
          <Link to="/galeri">Galeri</Link>
          <Link to="/login">Masuk</Link>
          <Link to="/register">Daftar</Link>
        </div>
      </footer>
    </div>
  );
}

export default RoutinePage;
