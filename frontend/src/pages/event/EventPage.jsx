import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import SiteHeader from '../../components/layout/SiteHeader';
import './EventPage.css';

const EVENT_TABS = [
  {
    id: 'upcoming',
    label: 'Upcoming Event',
    kicker: '[BELUM ADA EVENT MENDATANG]',
    title: 'Belum ada upcoming event yang dipublikasikan',
    body: 'Event mendatang yang ditambahkan pengurus akan tampil di halaman ini lengkap dengan tanggal, lokasi, kategori jarak, dan pembaruan bertahap sebelum hari pelaksanaan.',
    fields: ['Judul event dan tanggal pelaksanaan', 'Titik kumpul dan jarak lari', 'Pembaruan fase pre-running hingga post-running'],
  },
  {
    id: 'completed',
    label: 'Selesai / Rekap',
    kicker: '[BELUM ADA REKAP EVENT]',
    title: 'Belum ada arsip event yang selesai',
    body: 'Setiap event yang telah berakhir akan berpindah ke arsip ini bersama rangkuman kegiatan dan dokumentasi post-running agar pengunjung bisa melihat jejak aktivitas komunitas.',
    fields: ['Ringkasan jalannya kegiatan', 'Dokumentasi foto dan arsip', 'Catatan evaluasi pasca-lari'],
  },
];

const PHASE_STRUCTURE = [
  {
    index: '01',
    name: 'Pre-Running',
    detail: 'Briefing sebelum hari lari: titik kumpul, waktu hadir, rute atau jarak, dan daftar perlengkapan yang perlu disiapkan.',
  },
  {
    index: '02',
    name: 'Running (Hari-H)',
    detail: 'Pembaruan selama acara berlangsung: urutan keberangkatan, pembagian kelompok atau ritme lari, serta catatan lapangan.',
  },
  {
    index: '03',
    name: 'Post-Running',
    detail: 'Rangkuman setelah selesai berlari: dokumentasi kegiatan, catatan hasil, dan evaluasi untuk event berikutnya.',
  },
];

function EventPage() {
  const { user, loading } = useAuth();
  const shellRef = useRef(null);
  const [activeTab, setActiveTab] = useState('upcoming');

  useScrollReveal(shellRef);

  const handleTabKeyDown = (e, currentIndex) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (currentIndex + dir + EVENT_TABS.length) % EVENT_TABS.length;
    const nextTab = EVENT_TABS[nextIdx];
    setActiveTab(nextTab.id);
    document.getElementById(`event-tab-${nextTab.id}`)?.focus();
  };

  const currentTab = EVENT_TABS.find((tab) => tab.id === activeTab) || EVENT_TABS[0];

  return (
    <div ref={shellRef} className="wl-event-shell">
      <a href="#main-content" className="wl-skip-link">
        Langsung ke daftar event
      </a>

      <SiteHeader />

      <main id="main-content" className="wl-event-main" tabIndex={-1}>
        <div className="wl-event-header">
          <div>
            <Link to="/" className="wl-event-back">
              Kembali ke Beranda
            </Link>
            <h1 className="wl-event-title" data-reveal="wipe">
              Event komunitas
            </h1>
            <p className="wl-section-lead">
              Agenda lari komunitas yang memuat catatan lengkap dari tahap persiapan sampai dokumentasi selesai berlari.
            </p>
          </div>
          <p className="wl-gallery-note">
            Status saat ini: data event belum terhubung ke API backend. Setiap event nyata yang dibuat admin akan otomatis menggantikan tampilan kosong di bawah ini.
          </p>
        </div>

        <section aria-labelledby="event-list-heading" className="wl-event-board">
          <h2 id="event-list-heading" className="wl-sr-only">
            Daftar event komunitas
          </h2>

          <div className="wl-event-tablist" role="tablist" aria-label="Filter status event">
            {EVENT_TABS.map((tab, index) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  id={`event-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`event-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`wl-event-tab ${selected ? 'is-selected' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`event-panel-${currentTab.id}`}
            role="tabpanel"
            aria-labelledby={`event-tab-${currentTab.id}`}
            className="wl-event-empty-panel"
            data-reveal="row"
          >
            <p className="wl-empty-kicker">{currentTab.kicker}</p>
            <h3 className="wl-event-empty-title">{currentTab.title}</h3>
            <p className="wl-empty-body">{currentTab.body}</p>
            <ul className="wl-event-empty-list">
              {currentTab.fields.map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
            <div className="wl-event-preview-row">
              <Link to="/event/pratinjau" className="wl-event-preview-link">
                Lihat pratinjau halaman detail event
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="phase-structure-heading" className="wl-event-phases">
          <div className="wl-event-phases-head">
            <h2 id="phase-structure-heading" className="wl-section-title" data-reveal="wipe">
              Struktur fase di tiap event
            </h2>
            <p className="wl-section-lead">
              Saat halaman detail event dibuka nanti, pengurus dapat menambah dan memperbarui isi dari ketiga fase berikut secara bertahap.
            </p>
          </div>

          <div className="wl-event-phase-grid">
            {PHASE_STRUCTURE.map((phase, idx) => (
              <article
                key={phase.index}
                className="wl-event-phase-item"
                data-reveal="row"
                style={{ '--stagger-i': idx }}
              >
                <span className="wl-event-phase-num" aria-hidden="true">
                  {phase.index}
                </span>
                <h3 className="wl-event-phase-name">{phase.name}</h3>
                <p className="wl-event-phase-detail">{phase.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wl-event-cta-band" aria-labelledby="event-cta-heading">
          <div className="wl-event-cta-copy">
            <h2 id="event-cta-heading" className="wl-event-cta-title" data-reveal="wipe">
              Lihat suasana komunitas sambil menunggu agenda baru
            </h2>
            <p className="wl-event-cta-desc">
              {user
                ? `Akun Anda aktif sebagai ${user.name}. Kunjungi galeri untuk melihat ilustrasi kegiatan komunitas dari pemanasan hingga pendinginan.`
                : 'Kunjungi galeri untuk melihat gambaran aktivitas lari, atau buat akun member agar siap saat jadwal event mulai dipublikasikan.'}
            </p>
          </div>
          <div className="wl-event-cta-actions">
            <Link to="/galeri" className="wl-home-btn is-volt is-large">
              <span>Buka Galeri</span>
              <span aria-hidden="true">→</span>
            </Link>
            {!user && !loading && (
              <Link to="/register" className="wl-home-btn is-ghost-dark is-large">
                Daftar Member
              </Link>
            )}
          </div>
        </section>
      </main>

      <footer className="wl-guest-footer">
        <span className="wl-footer-brand">WEBLARI</span>
        <div className="wl-footer-links">
          <Link to="/">Beranda</Link>
          <Link to="/event">Event</Link>
          <Link to="/galeri">Galeri</Link>
          <Link to="/login">Masuk</Link>
          <Link to="/register">Daftar</Link>
        </div>
      </footer>
    </div>
  );
}

export default EventPage;
