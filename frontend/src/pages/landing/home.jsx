import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { GALLERY_ITEMS } from '../../data/galleryItems';
import SiteHeader from '../../components/layout/SiteHeader';
import GalleryLightbox from '../../components/gallery/GalleryLightbox';
import heroRunningDawn from '../../assets/hero-running-dawn.jpg';
import heroStreetPredawn from '../../assets/hero-street-predawn.jpg';
import heroTrackCooldown from '../../assets/hero-track-cooldown.jpg';

const FEATURED_GALLERY = GALLERY_ITEMS.slice(0, 4);

const HERO_SLIDES = [
  {
    id: '01',
    src: heroRunningDawn,
    label: 'Lintasan fajar',
    alt: 'Empat pelari berlari bersama di tikungan lintasan stadion saat fajar',
    objectPosition: '72% 48%',
  },
  {
    id: '02',
    src: heroStreetPredawn,
    label: 'Lari jalanan',
    alt: 'Lima pelari berlari dalam formasi di jalan beraspal rindang saat pagi berkabut',
    objectPosition: '72% 52%',
  },
  {
    id: '03',
    src: heroTrackCooldown,
    label: 'Pendinginan',
    alt: 'Empat pelari berjalan santai untuk pendinginan di tepi lintasan saat matahari terbit',
    objectPosition: '74% 45%',
  },
];

const SLIDE_INTERVAL_MS = 6000;

const EVENT_PHASES = [
  {
    index: '01',
    key: 'pre',
    label: 'Pre-Running',
    title: 'Persiapan sebelum garis start',
    summary: 'Pengurus menambahkan briefing awal sebelum event dimulai. Peserta dan pengunjung bisa membaca lokasi kumpul, waktu kehadiran, serta catatan perlengkapan yang dibutuhkan.',
    fields: ['Titik kumpul dan waktu hadir', 'Catatan rute atau jarak lari', 'Daftar perlengkapan wajib'],
  },
  {
    index: '02',
    key: 'during',
    label: 'Running (Hari-H)',
    title: 'Alur kegiatan saat berlari',
    summary: 'Selama kegiatan berlangsung, admin dapat memperbarui informasi hari-H agar seluruh anggota mengikuti urutan acara, pembagian kelompok lari, dan arahan lapangan dari satu tempat.',
    fields: ['Susunan keberangkatan peserta', 'Pembagian kelompok dan ritme lari', 'Pembaruan lapangan selama acara'],
  },
  {
    index: '03',
    key: 'post',
    label: 'Post-Running',
    title: 'Rekap dan dokumentasi selesai lari',
    summary: 'Setelah kegiatan selesai, event tidak menghilang begitu saja. Pengurus menambahkan rangkuman dan dokumentasi sehingga pengunjung guest dapat melihat bagaimana komunitas ini aktif berjalan.',
    fields: ['Ringkasan jalannya kegiatan', 'Dokumentasi foto atau tautan arsip', 'Catatan evaluasi untuk event berikutnya'],
  },
];

const AGENDA_TABS = [
  {
    id: 'upcoming',
    label: 'Upcoming Event',
    emptyTitle: 'Belum ada upcoming event yang dipublikasikan',
    emptyBody: 'Daftar ini akan terisi otomatis saat admin menambahkan event baru beserta fase pre-running, hari-H, dan post-running ke dalam sistem.',
    schemaNote: 'Kolom data siap terhubung: judul event, tanggal, lokasi, jarak, dan fase kegiatan.',
  },
  {
    id: 'completed',
    label: 'Selesai / Rekap',
    emptyTitle: 'Belum ada arsip rekap event',
    emptyBody: 'Event yang sudah selesai beserta dokumentasi post-running akan tampil di sini agar pengunjung baru dapat melihat riwayat kegiatan komunitas.',
    schemaNote: 'Kolom data siap terhubung: ringkasan kegiatan, dokumentasi, dan catatan pasca-lari.',
  },
];

const ROUTINE_SLOTS = [
  { label: 'Hari & Jam', value: '[BELUM DIJADWALKAN]' },
  { label: 'Titik Kumpul', value: '[MENUNGGU DATA ADMIN]' },
  { label: 'Target Pace', value: '[BELUM DITENTUKAN]' },
  { label: 'Pendaftaran', value: 'Tidak perlu form daftar' },
];

function clamp(num, min, max) {
  return Math.min(max, Math.max(min, num));
}

function HomePage() {
  const { user, loading, logout } = useAuth();

  const shellRef = useRef(null);
  const timelineRef = useRef(null);
  const routineRef = useRef(null);
  const agendaRef = useRef(null);
  const galleryRef = useRef(null);
  const galleryItemRefs = useRef([]);
  const closingRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activePhase, setActivePhase] = useState(0);
  const [activeAgendaTab, setActiveAgendaTab] = useState('upcoming');

  // Respect live changes to OS reduced-motion preference (R-39)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Selective reversible IntersectionObserver scroll triggers (no hero, no gallery double-stack)
  useScrollReveal(shellRef);

  // Continuous auto-advance hero photo slider (owner override: no pause button)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  // Scroll-linked parallax engine using CSS variables & rAF (zero React re-renders per frame)
  useEffect(() => {
    const rootEl = shellRef.current;
    if (!rootEl) return;

    const resetVars = () => {
      rootEl.style.setProperty('--scroll-progress', '0');
      rootEl.style.setProperty('--hero-y', '0px');
      rootEl.style.setProperty('--hero-photo-y', '0px');
      rootEl.style.setProperty('--hero-far-y', '0px');
      rootEl.style.setProperty('--hero-mid-y', '0px');
      rootEl.style.setProperty('--timeline-progress', '0');
      rootEl.style.setProperty('--timeline-bg-y', '0px');
      rootEl.style.setProperty('--phase-shift-y', '0px');
      rootEl.style.setProperty('--ribbon-x', '0px');
      rootEl.style.setProperty('--routine-board-y', '0px');
      rootEl.style.setProperty('--agenda-bg-y', '0px');
      rootEl.style.setProperty('--agenda-side-y', '0px');
      rootEl.style.setProperty('--gallery-a-y', '0px');
      rootEl.style.setProperty('--gallery-b-y', '0px');
      rootEl.style.setProperty('--closing-y', '0px');
      galleryItemRefs.current.forEach((el) => {
        if (el) el.style.setProperty('--item-clip', '0%');
      });
    };

    if (prefersReducedMotion) {
      resetVars();
      return;
    }

    let rafId = null;

    const sectionProgress = (el, vh) => {
      const rect = el.getBoundingClientRect();
      return clamp((vh - rect.top) / (vh + rect.height), 0, 1);
    };

    const updateParallax = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const totalProgress = docHeight > 0 ? clamp(scrollY / docHeight, 0, 1) : 0;

      rootEl.style.setProperty('--scroll-progress', totalProgress.toFixed(4));
      rootEl.style.setProperty('--hero-photo-y', `${(scrollY * 0.14).toFixed(1)}px`);
      rootEl.style.setProperty('--hero-far-y', `${(scrollY * 0.24).toFixed(1)}px`);
      rootEl.style.setProperty('--hero-mid-y', `${(scrollY * 0.4).toFixed(1)}px`);
      rootEl.style.setProperty('--hero-y', `${(scrollY * -0.08).toFixed(1)}px`);

      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const span = Math.max(rect.height - vh * 0.45, 1);
        const progress = clamp((vh * 0.35 - rect.top) / span, 0, 1);
        const bgProgress = sectionProgress(timelineRef.current, vh);
        rootEl.style.setProperty('--timeline-progress', progress.toFixed(4));
        rootEl.style.setProperty('--timeline-bg-y', `${((0.5 - bgProgress) * 90).toFixed(1)}px`);
        const shift = (progress - 0.5) * -64;
        rootEl.style.setProperty('--phase-shift-y', `${shift.toFixed(1)}px`);

        const nextPhase = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
        setActivePhase((prev) => (prev === nextPhase ? prev : nextPhase));
      }

      if (routineRef.current) {
        const progress = sectionProgress(routineRef.current, vh);
        rootEl.style.setProperty('--ribbon-x', `${((0.5 - progress) * 140).toFixed(1)}px`);
        rootEl.style.setProperty('--routine-board-y', `${((0.5 - progress) * 44).toFixed(1)}px`);
      }

      if (agendaRef.current) {
        const progress = sectionProgress(agendaRef.current, vh);
        rootEl.style.setProperty('--agenda-bg-y', `${((0.5 - progress) * 84).toFixed(1)}px`);
        rootEl.style.setProperty('--agenda-side-y', `${((progress - 0.5) * 38).toFixed(1)}px`);
      }

      if (galleryRef.current) {
        const progress = sectionProgress(galleryRef.current, vh);
        rootEl.style.setProperty('--gallery-a-y', `${((0.5 - progress) * 28).toFixed(1)}px`);
        rootEl.style.setProperty('--gallery-b-y', `${((progress - 0.5) * 28).toFixed(1)}px`);
      }

      // Per-item clip-path reveal so Row 1 opens before Row 2 enters viewport
      galleryItemRefs.current.forEach((el) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const itemProgress = clamp((vh * 0.96 - rect.top) / (vh * 0.54), 0, 1);
        const clip = (1 - itemProgress) * 10;
        el.style.setProperty('--item-clip', `${clip.toFixed(2)}%`);
      });

      if (closingRef.current) {
        const progress = sectionProgress(closingRef.current, vh);
        rootEl.style.setProperty('--closing-y', `${((0.5 - progress) * 90).toFixed(1)}px`);
      }

      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const handleTabKeyDown = (e, currentIndex) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (currentIndex + dir + AGENDA_TABS.length) % AGENDA_TABS.length;
    const nextTab = AGENDA_TABS[nextIdx];
    setActiveAgendaTab(nextTab.id);
    document.getElementById(`agenda-tab-${nextTab.id}`)?.focus();
  };

  const currentPhase = EVENT_PHASES[activePhase];
  const currentAgenda = AGENDA_TABS.find((t) => t.id === activeAgendaTab) || AGENDA_TABS[0];

  return (
    <div ref={shellRef} className="wl-guest-shell">
      <a href="#main-content" className="wl-skip-link">
        Langsung ke konten utama
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        {/* SECTION 1: MULTI-LAYER PARALLAX HERO */}
        <section className="wl-parallax-hero" aria-labelledby="hero-heading">
          {/* Base parallax layer: auto-scrolling 3-photo strip (R-40: explicit dimensions, fetchPriority=high on first slide) */}
          <div className="wl-layer wl-layer-photo" aria-roledescription="carousel" aria-label="Galeri foto aktivitas komunitas lari">
            <div
              className="wl-hero-slider-track"
              style={{
                transform: `translate3d(-${activeSlide * 100}%, 0, 0)`,
              }}
            >
              {HERO_SLIDES.map((slide, idx) => (
                <div key={slide.id} className="wl-hero-slide" aria-hidden={idx !== activeSlide}>
                  <img
                    src={slide.src}
                    width={1344}
                    height={756}
                    alt={slide.alt}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    decoding={idx === 0 ? 'sync' : 'async'}
                    className="wl-hero-photo"
                    style={{ objectPosition: slide.objectPosition }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contrast scrim preserving photography on the right while ensuring WCAG AA text on the left (R-25) */}
          <div className="wl-hero-scrim" aria-hidden="true" />

          {/* Far parallax layer: 400m curved athletics lanes motif (R-07) */}
          <div className="wl-layer wl-layer-far" aria-hidden="true">
            <svg className="wl-hero-track-svg" viewBox="0 0 1440 820" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
              <path d="M1520 90H860C616.995 90 420 286.995 420 530C420 773.005 616.995 970 860 970H1520" stroke="currentColor" strokeWidth="1.5" />
              <path d="M1520 160H860C655.655 160 490 325.655 490 530C490 734.345 655.655 900 860 900H1520" stroke="currentColor" strokeWidth="1.5" />
              <path d="M1520 230H860C694.315 230 560 364.315 560 530C560 695.685 694.315 830 860 830H1520" stroke="currentColor" strokeWidth="1.5" />
              <path d="M1520 300H860C732.975 300 630 402.975 630 530C630 657.025 732.975 760 860 760H1520" stroke="currentColor" strokeWidth="1.5" />
              <line x1="860" y1="50" x2="860" y2="340" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
            </svg>
          </div>

          {/* Mid parallax layer: oversized editorial word depth */}
          <div className="wl-layer wl-layer-mid" aria-hidden="true">
            <span className="wl-ghost-word">RUN CLUB</span>
          </div>

          {/* Foreground content layer */}
          <div className="wl-hero-content">
            <h1 id="hero-heading" className="wl-parallax-title">
              KOMUNITAS LARI.
              <br />
              DARI RUTINAN
              <br />
              <span>SAMPAI FINISH.</span>
            </h1>
            <p className="wl-parallax-lead">
              {user
                ? `Selamat datang kembali, ${user.name}. Halaman ini menampilkan alur kegiatan komunitas mulai dari jadwal lari rutinan sampai dokumentasi event.`
                : 'Ruang terbuka bagi pengunjung dan pelari untuk melihat bagaimana komunitas berjalan: jadwal rutinan tanpa form pendaftaran, agenda event, hingga catatan pasca-lari.'}
            </p>

            <div className="wl-hero-actions">
              <a href="#alur-event" className="wl-home-btn is-volt is-large">
                <span>Lihat Alur Komunitas</span>
                <span aria-hidden="true">→</span>
              </a>
              {!user && !loading && (
                <Link to="/register" className="wl-home-btn is-ghost-dark is-large">
                  Gabung Member
                </Link>
              )}
            </div>

            {/* Minimal dot indicators for the continuous hero slider */}
            <div className="wl-slide-dots" role="group" aria-label="Indikator foto latar hero">
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button key={slide.id} type="button" className={`wl-slide-dot ${isCurrent ? 'is-active' : ''}`} aria-pressed={isCurrent} aria-label={`Tampilkan foto ${idx + 1}: ${slide.label}`} onClick={() => setActiveSlide(idx)}>
                    <span className="wl-slide-dot-mark" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 2: STICKY ASYMMETRIC PARALLAX STORY (PRE -> DURING -> POST) */}
        <section id="alur-event" ref={timelineRef} className="wl-timeline-section" aria-labelledby="timeline-heading">
          <div className="wl-section-bg-mark is-timeline" aria-hidden="true">
            <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-60 440C160 120 620 120 860 440" stroke="currentColor" strokeWidth="1.5" />
              <path d="M40 440C220 200 580 200 760 440" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="wl-timeline-grid">
            <div className="wl-timeline-sticky">
              <h2 id="timeline-heading" className="wl-section-title" data-reveal="wipe">
                Alur satu event komunitas
              </h2>
              <p className="wl-section-lead">Setiap upcoming event dirancang memiliki catatan hidup dari awal persiapan sampai selesai berlari. Gulir ke bawah untuk melihat tahapannya.</p>

              <div className="wl-stage-readout" aria-live="polite">
                <span className="wl-stage-index">{currentPhase.index}</span>
                <div className="wl-stage-meta">
                  <strong>{currentPhase.label}</strong>
                  <span>{currentPhase.title}</span>
                </div>
              </div>

              <div className="wl-vertical-track" aria-hidden="true">
                <div className="wl-vertical-track-fill" />
              </div>
            </div>

            <div className="wl-timeline-chapters">
              {EVENT_PHASES.map((phase) => (
                <article key={phase.key} className="wl-chapter" data-reveal="slide">
                  <div className="wl-chapter-num" aria-hidden="true">
                    {phase.index}
                  </div>
                  <div className="wl-chapter-body">
                    <span className="wl-chapter-label">{phase.label}</span>
                    <h3 className="wl-chapter-title">{phase.title}</h3>
                    <p className="wl-chapter-summary">{phase.summary}</p>
                    <ul className="wl-chapter-list">
                      {phase.fields.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: HORIZONTAL PARALLAX RIBBON + ROUTINE SCHEDULE BOARD */}
        <section id="rutinan" ref={routineRef} className="wl-routine-section" aria-labelledby="routine-heading">
          <div className="wl-ribbon-viewport" aria-hidden="true">
            <div className="wl-ribbon-track">
              <span>JADWAL RUTINAN</span>
              <span>•</span>
              <span>TANPA FORM DAFTAR</span>
              <span>•</span>
              <span>DATANG DAN LARI</span>
              <span>•</span>
              <span>JADWAL RUTINAN</span>
              <span>•</span>
              <span>TANPA FORM DAFTAR</span>
            </div>
          </div>

          <div className="wl-routine-grid">
            <div className="wl-routine-copy">
              <h2 id="routine-heading" className="wl-section-title is-light" data-reveal="wipe">
                Rutinan tanpa pendaftaran
              </h2>
              <p className="wl-section-lead is-light">
                Tidak semua sesi lari butuh registrasi. Untuk lari mingguan komunitas, admin cukup membagikan jadwal agar siapa pun bisa langsung memeriksa hari, jam, titik kumpul, dan target pace lalu bergabung di lokasi.
              </p>
              <p className="wl-routine-note">Status saat ini: papan jadwal belum terhubung ke data admin. Struktur tampilan sudah disiapkan agar langsung menampilkan jadwal nyata setelah API rutinan diaktifkan.</p>
            </div>

            <div className="wl-routine-board">
              <div className="wl-routine-board-head">
                <strong>Papan Jadwal Rutinan</strong>
                <span>MODE: BACA SAJA</span>
              </div>
              <dl className="wl-routine-dl">
                {ROUTINE_SLOTS.map((slot, idx) => (
                  <div
                    key={slot.label}
                    className="wl-routine-row"
                    data-reveal="row"
                    style={{ '--stagger-i': idx }}
                  >
                    <dt>{slot.label}</dt>
                    <dd>{slot.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* SECTION 4: ASYMMETRIC TABBED AGENDA & COMMUNITY ROLES */}
        <section id="agenda" ref={agendaRef} className="wl-agenda-section" aria-labelledby="agenda-heading">
          <div className="wl-section-bg-word is-agenda" aria-hidden="true">
            AGENDA
          </div>

          <div className="wl-agenda-grid">
            <div className="wl-agenda-main">
              <h2 id="agenda-heading" className="wl-section-title" data-reveal="wipe">
                Agenda dan rekap komunitas
              </h2>

              <div className="wl-agenda-tablist" role="tablist" aria-label="Filter status event komunitas">
                {AGENDA_TABS.map((tab, index) => {
                  const selected = tab.id === activeAgendaTab;
                  return (
                    <button
                      key={tab.id}
                      id={`agenda-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`agenda-panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      className={`wl-agenda-tab ${selected ? 'is-selected' : ''}`}
                      onClick={() => setActiveAgendaTab(tab.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div id={`agenda-panel-${currentAgenda.id}`} role="tabpanel" aria-labelledby={`agenda-tab-${currentAgenda.id}`} className="wl-agenda-panel">
                <p className="wl-empty-kicker">[BELUM ADA DATA]</p>
                <h3 className="wl-empty-title">{currentAgenda.emptyTitle}</h3>
                <p className="wl-empty-body">{currentAgenda.emptyBody}</p>
                <p className="wl-empty-schema">{currentAgenda.schemaNote}</p>
              </div>
            </div>

            <div className="wl-roles-column">
              <h3 className="wl-roles-heading">Peran di dalam WebLari</h3>
              <p className="wl-roles-intro">Alur aplikasi memisahkan akses pengunjung umum, anggota komunitas, dan pengurus agar setiap informasi mudah ditemukan dan dikelola.</p>
              <dl className="wl-roles-list">
                <div data-reveal="row" style={{ '--stagger-i': 0 }}>
                  <dt>Pengunjung (Guest)</dt>
                  <dd>Melihat aktivitas komunitas, jadwal rutinan tanpa daftar, upcoming event, dan rekap kegiatan yang sudah selesai.</dd>
                </div>
                <div data-reveal="row" style={{ '--stagger-i': 1 }}>
                  <dt>Anggota (Member)</dt>
                  <dd>Memiliki akun terverifikasi di sistem WebLari untuk masuk ke ekosistem komunitas dan mengikuti agenda resmi.</dd>
                </div>
                <div data-reveal="row" style={{ '--stagger-i': 2 }}>
                  <dt>Pengurus (Admin)</dt>
                  <dd>Menambahkan event, memperbarui fase pre-running hingga post-running, membagikan jadwal rutinan, dan mengelola member.</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* SECTION 5: ASYMMETRIC EDITORIAL GALLERY */}
        <section id="galeri" ref={galleryRef} className="wl-gallery-section" aria-labelledby="gallery-heading">
          <div className="wl-gallery-inner">
            <div className="wl-gallery-head">
              <div>
                <h2 id="gallery-heading" className="wl-section-title" data-reveal="wipe">
                  Galeri aktivitas
                </h2>
                <p className="wl-section-lead">Cuplikan suasana lari dari pemanasan hingga pendinginan. Setiap foto dapat dibuka untuk tampilan penuh.</p>
              </div>
              <p className="wl-gallery-note">Ilustrasi suasana kegiatan. Nantinya dokumentasi asli dari setiap event dan rutinan akan tampil di bagian ini.</p>
            </div>

            <div className="wl-gallery-grid">
              {FEATURED_GALLERY.map((item, idx) => (
                <figure
                  key={item.id}
                  ref={(el) => {
                    galleryItemRefs.current[idx] = el;
                  }}
                  className={`wl-gallery-item ${item.span}`}
                >
                  <button type="button" className="wl-gallery-trigger" aria-label={`Buka foto penuh: ${item.title}`} onClick={() => setActivePhoto(item)}>
                    <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" className="wl-gallery-img" />
                  </button>
                  <figcaption className="wl-gallery-caption">
                    <span className="wl-gallery-phase">{item.phase}</span>
                    <strong>{item.title}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="wl-gallery-more-row">
              <Link to="/galeri" className="wl-gallery-more-link">
                <span>Lihat semua foto</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 6: CLOSING PARALLAX CALL TO ACTION */}
        <section id="gabung" ref={closingRef} className="wl-closing-section" aria-labelledby="closing-heading">
          <div className="wl-closing-parallax" aria-hidden="true">
            <svg className="wl-closing-arc-svg" viewBox="0 0 900 420" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-40 380C180 120 720 120 940 380" stroke="currentColor" strokeWidth="2" />
              <path d="M40 380C220 185 680 185 860 380" stroke="currentColor" strokeWidth="1.5" />
              <path d="M120 380C260 245 640 245 780 380" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="wl-closing-inner">
            <h2 id="closing-heading" className="wl-closing-title" data-reveal="wipe">
              Siap bergabung di lintasan bersama kami?
            </h2>
            <p className="wl-closing-lead">
              {user
                ? `Akun Anda saat ini masuk sebagai ${user.name}. Gunakan halaman ini untuk memantau pembaruan komunitas saat data event dan rutinan mulai aktif.`
                : 'Buat akun member WebLari sekarang agar profil Anda siap saat fitur agenda event dan pendaftaran kegiatan dibuka.'}
            </p>
            <div className="wl-hero-actions">
              {user ? (
                <button type="button" onClick={logout} className="wl-home-btn is-volt is-large">
                  Keluar dari Akun
                </button>
              ) : (
                <>
                  <Link to="/register" className="wl-home-btn is-volt is-large">
                    <span>Buat Akun Member</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link to="/login" className="wl-home-btn is-ghost-dark is-large">
                    Masuk ke Akun
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="wl-guest-footer">
        <span className="wl-footer-brand">WEBLARI</span>
        <div className="wl-footer-links">
          <Link to="/">Beranda</Link>
          <a href="#rutinan">Rutinan</a>
          <a href="#agenda">Agenda</a>
          <Link to="/galeri">Galeri</Link>
          <Link to="/login">Masuk</Link>
          <Link to="/register">Daftar</Link>
        </div>
      </footer>

      <GalleryLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
}

export default HomePage;
