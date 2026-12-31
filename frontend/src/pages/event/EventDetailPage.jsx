import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { GALLERY_ITEMS } from '../../data/galleryItems';
import SiteHeader from '../../components/layout/SiteHeader';
import GalleryLightbox from '../../components/gallery/GalleryLightbox';
import './EventDetailPage.css';

const SECTION_NAV = [
  { id: 'rute', index: '01', label: 'Rute' },
  { id: 'foto', index: '02', label: 'Foto' },
  { id: 'juara', index: '03', label: 'Juara' },
  { id: 'sponsor', index: '04', label: 'Sponsor' },
];

// Explicitly labeled sample data for visual preview until GET /api/events/:id is ready.
const SAMPLE_EVENT = {
  title: 'Contoh Event Lari Komunitas',
  status: 'Selesai (Contoh)',
  date: '[CONTOH] Minggu, 14 Feb 2027',
  location: '[CONTOH] Area Stadion Utama',
  routes: [
    {
      id: '5k',
      label: '5K',
      startFinish: 'Pintu Utama Stadion (Loop 1x)',
      recordedDistance: '5,1 KM',
      elevation: '+16 m',
      surface: 'Aspal taman & lintasan luar',
      pathD: 'M96 142C132 76 238 60 330 82C420 104 492 78 532 118C548 150 470 174 360 166C240 156 150 172 96 142Z',
      startPt: [96, 142],
      turnPt: [532, 118],
      turnLabel: 'TURN 2.6 KM',
    },
    {
      id: '10k',
      label: '10K',
      startFinish: 'Pintu Utama Stadion (Loop 2x)',
      recordedDistance: '10,2 KM',
      elevation: '+38 m',
      surface: 'Aspal kota & lintasan stadion',
      pathD: 'M72 152C95 82 182 48 274 70C350 88 386 140 468 122C528 109 560 66 576 52C586 92 562 156 492 170C384 191 312 126 206 154C150 169 96 172 72 152Z',
      startPt: [72, 152],
      turnPt: [576, 52],
      turnLabel: 'TURN 5.1 KM',
    },
    {
      id: '21k',
      label: '21K',
      startFinish: 'Pintu Utama Stadion (Out & Back)',
      recordedDistance: '21,1 KM',
      elevation: '+112 m',
      surface: 'Jalan raya kota & jembatan',
      pathD: 'M60 164C108 110 176 148 232 94C284 44 368 42 428 84C488 126 528 60 584 44C592 94 556 144 494 156C432 168 382 120 318 148C254 176 168 188 112 176C88 172 70 170 60 164Z',
      startPt: [60, 164],
      turnPt: [584, 44],
      turnLabel: 'TURN 10.6 KM',
    },
  ],
  photos: GALLERY_ITEMS.slice(0, 4),
  winners: [
    { rank: '01', name: 'Peserta Contoh A', category: '5K Umum', time: '00:21:14' },
    { rank: '01', name: 'Peserta Contoh B', category: '10K Umum', time: '00:41:18' },
    { rank: '01', name: 'Peserta Contoh C', category: '21K Umum', time: '01:32:45' },
  ],
  sponsors: [
    { name: 'Sponsor Contoh A', role: 'Partner Hidrasi' },
    { name: 'Sponsor Contoh B', role: 'Partner Dokumentasi' },
    { name: 'Sponsor Contoh C', role: 'Support Venue' },
  ],
};

function EventDetailPage() {
  const { id } = useParams();
  const shellRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [activeRouteId, setActiveRouteId] = useState(SAMPLE_EVENT.routes[0].id);

  useScrollReveal(shellRef);

  const currentRoute =
    SAMPLE_EVENT.routes.find((r) => r.id === activeRouteId) || SAMPLE_EVENT.routes[0];

  const handleRouteKeyDown = (e, idx) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + dir + SAMPLE_EVENT.routes.length) % SAMPLE_EVENT.routes.length;
    const nextRoute = SAMPLE_EVENT.routes[nextIdx];
    setActiveRouteId(nextRoute.id);
    document.getElementById(`route-tab-${nextRoute.id}`)?.focus();
  };

  return (
    <div ref={shellRef} className="wl-detail-shell">
      <a href="#main-content" className="wl-skip-link">
        Langsung ke detail event
      </a>

      <SiteHeader />

      <main id="main-content" className="wl-detail-main" tabIndex={-1}>
        <section className="wl-detail-hero" aria-labelledby="detail-heading">
          <Link to="/event" className="wl-detail-back">
            Kembali ke Daftar Event
          </Link>

          <p className="wl-sample-banner" role="note">
            [DATA CONTOH / PREVIEW] Isi di bawah ini adalah data contoh untuk melihat tampilan multi-jarak dan multi-rute sebelum terhubung ke API backend.
          </p>

          <div className="wl-detail-hero-row">
            <div>
              <h1 id="detail-heading" className="wl-detail-title" data-reveal="wipe">
                {SAMPLE_EVENT.title}
              </h1>
              <p className="wl-section-lead">
                Ringkasan lengkap satu event: rute dinamis per kategori jarak, dokumentasi foto kegiatan, daftar juara, serta sponsor pendukung.
              </p>
            </div>
            <div className="wl-detail-id-box">
              <span>ID EVENT</span>
              <strong>{id}</strong>
            </div>
          </div>

          <dl className="wl-detail-meta-grid">
            <div>
              <dt>Status</dt>
              <dd>{SAMPLE_EVENT.status}</dd>
            </div>
            <div>
              <dt>Tanggal</dt>
              <dd>{SAMPLE_EVENT.date}</dd>
            </div>
            <div>
              <dt>Lokasi</dt>
              <dd>{SAMPLE_EVENT.location}</dd>
            </div>
            <div>
              <dt>Kategori Jarak</dt>
              <dd>{SAMPLE_EVENT.routes.map((r) => r.label).join(' / ')}</dd>
            </div>
          </dl>
        </section>

        <nav className="wl-detail-phase-nav" aria-label="Lompat ke bagian event">
          {SECTION_NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="wl-phase-jump">
              <span className="wl-phase-jump-num">{item.index}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="wl-detail-timeline">
          {/* 01 RUTE DINAMIS PER KATEGORI JARAK */}
          <section id="rute" className="wl-detail-phase" aria-labelledby="rute-heading" data-reveal="row" style={{ '--stagger-i': 0 }}>
            <div className="wl-detail-phase-side">
              <span className="wl-detail-phase-num" aria-hidden="true">
                01
              </span>
              <span className="wl-detail-phase-label">Lintasan</span>
              <h2 id="rute-heading" className="wl-detail-phase-title">
                Rute tercatat
              </h2>
            </div>

            <div className="wl-detail-phase-card">
              <div className="wl-route-tablist" role="tablist" aria-label="Pilih kategori jarak dan rute">
                {SAMPLE_EVENT.routes.map((route, idx) => {
                  const selected = route.id === activeRouteId;
                  return (
                    <button
                      key={route.id}
                      id={`route-tab-${route.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`route-panel-${route.id}`}
                      tabIndex={selected ? 0 : -1}
                      className={`wl-route-tab ${selected ? 'is-selected' : ''}`}
                      onClick={() => setActiveRouteId(route.id)}
                      onKeyDown={(e) => handleRouteKeyDown(e, idx)}
                    >
                      {route.label}
                    </button>
                  );
                })}
              </div>

              <div
                id={`route-panel-${currentRoute.id}`}
                role="tabpanel"
                aria-labelledby={`route-tab-${currentRoute.id}`}
                className="wl-route-panel"
              >
                <div className="wl-route-map-preview" aria-hidden="true">
                  <svg viewBox="0 0 640 210" fill="none" xmlns="http://www.w3.org/2000/svg" className="wl-route-svg">
                    <path
                      d={currentRoute.pathD}
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx={currentRoute.startPt[0]} cy={currentRoute.startPt[1]} r="7" fill="#d6ff38" stroke="#0b0d0c" strokeWidth="2.5" />
                    <circle cx={currentRoute.turnPt[0]} cy={currentRoute.turnPt[1]} r="6" fill="#0b0d0c" stroke="#d6ff38" strokeWidth="2.5" />
                    <text x={currentRoute.startPt[0] + 14} y={currentRoute.startPt[1] - 4} fill="#f6f5f0" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      START / FINISH
                    </text>
                    <text x={currentRoute.turnPt[0] - 88} y={currentRoute.turnPt[1] - 10} fill="#d6ff38" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      {currentRoute.turnLabel}
                    </text>
                  </svg>
                  <span className="wl-route-map-tag">[SKETSA RUTE {currentRoute.label}]</span>
                </div>

                <dl className="wl-route-spec-grid">
                  <div>
                    <dt>Start / Finish</dt>
                    <dd>{currentRoute.startFinish}</dd>
                  </div>
                  <div>
                    <dt>Jarak Tercatat</dt>
                    <dd>{currentRoute.recordedDistance}</dd>
                  </div>
                  <div>
                    <dt>Elevasi</dt>
                    <dd>{currentRoute.elevation}</dd>
                  </div>
                  <div>
                    <dt>Permukaan</dt>
                    <dd>{currentRoute.surface}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* 02 FOTO-FOTO */}
          <section id="foto" className="wl-detail-phase" aria-labelledby="foto-heading" data-reveal="row" style={{ '--stagger-i': 1 }}>
            <div className="wl-detail-phase-side">
              <span className="wl-detail-phase-num" aria-hidden="true">
                02
              </span>
              <span className="wl-detail-phase-label">Dokumentasi</span>
              <h2 id="foto-heading" className="wl-detail-phase-title">
                Foto-foto event
              </h2>
            </div>

            <div className="wl-detail-phase-card">
              <div className="wl-event-photo-grid">
                {SAMPLE_EVENT.photos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    className="wl-event-photo-btn"
                    aria-label={`Buka foto penuh: ${photo.title}`}
                    onClick={() => setActivePhoto(photo)}
                  >
                    <img
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="wl-event-photo-img"
                    />
                  </button>
                ))}
              </div>
              <div className="wl-detail-action-row">
                <Link to="/galeri" className="wl-detail-inline-link">
                  Lihat semua foto di Galeri
                </Link>
              </div>
            </div>
          </section>

          {/* 03 JUARA (OPSIONAL) */}
          <section id="juara" className="wl-detail-phase" aria-labelledby="juara-heading" data-reveal="row" style={{ '--stagger-i': 2 }}>
            <div className="wl-detail-phase-side">
              <span className="wl-detail-phase-num" aria-hidden="true">
                03
              </span>
              <span className="wl-detail-phase-label">Opsional</span>
              <h2 id="juara-heading" className="wl-detail-phase-title">
                Juara / Podium
              </h2>
            </div>

            <div className="wl-detail-phase-card">
              <div className="wl-table-wrap">
                <table className="wl-winners-table">
                  <caption className="wl-sr-only">Daftar contoh pemenang event per kategori</caption>
                  <thead>
                    <tr>
                      <th scope="col">Rank</th>
                      <th scope="col">Nama Peserta</th>
                      <th scope="col">Kategori</th>
                      <th scope="col">Waktu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_EVENT.winners.map((row) => (
                      <tr key={`${row.category}-${row.rank}`}>
                        <td className="wl-winner-rank">{row.rank}</td>
                        <td>{row.name}</td>
                        <td className="wl-winner-mono">{row.category}</td>
                        <td className="wl-winner-mono">{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 04 SPONSOR (OPSIONAL) */}
          <section id="sponsor" className="wl-detail-phase" aria-labelledby="sponsor-heading" data-reveal="row" style={{ '--stagger-i': 3 }}>
            <div className="wl-detail-phase-side">
              <span className="wl-detail-phase-num" aria-hidden="true">
                04
              </span>
              <span className="wl-detail-phase-label">Opsional</span>
              <h2 id="sponsor-heading" className="wl-detail-phase-title">
                Sponsor pendukung
              </h2>
            </div>

            <div className="wl-detail-phase-card">
              <div className="wl-sponsor-grid">
                {SAMPLE_EVENT.sponsors.map((sponsor) => (
                  <div key={sponsor.name} className="wl-sponsor-box">
                    <strong>{sponsor.name}</strong>
                    <span>{sponsor.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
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

      <GalleryLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
}

export default EventDetailPage;
