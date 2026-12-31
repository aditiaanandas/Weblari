import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function SiteHeader() {
  const { user, loading, logout } = useAuth();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isEvent = pathname === '/event' || pathname.startsWith('/event/');
  const isRoutine = pathname === '/rutinan';
  const isGallery = pathname === '/galeri';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileToggleRef = useRef(null);

  const sectionHref = (hash) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="wl-guest-header">
      <div className="wl-header-inner">
        <Link to="/" className="wl-guest-logo">
          WEBLARI
        </Link>

        <nav className="wl-guest-nav" aria-label="Navigasi utama">
          <Link to="/" className={`wl-nav-anchor ${isHome ? 'is-current' : ''}`} aria-current={isHome ? 'page' : undefined}>
            Beranda
          </Link>
          <Link to="/event" className={`wl-nav-anchor ${isEvent ? 'is-current' : ''}`} aria-current={isEvent ? 'page' : undefined}>
            Event
          </Link>
          <Link to="/rutinan" className={`wl-nav-anchor ${isRoutine ? 'is-current' : ''}`} aria-current={isRoutine ? 'page' : undefined}>
            Rutinan
          </Link>
          <Link to="/galeri" className={`wl-nav-anchor ${isGallery ? 'is-current' : ''}`} aria-current={isGallery ? 'page' : undefined}>
            Galeri
          </Link>
        </nav>

        <div className="wl-header-actions">
          {loading ? (
            <span className="wl-home-status" role="status">
              Memeriksa sesi...
            </span>
          ) : user ? (
            <>
              <span className="wl-home-user-chip">
                <strong>{user.name}</strong>
                <em>{user.role || 'member'}</em>
              </span>
              <button type="button" onClick={logout} className="wl-home-btn is-outline is-compact">
                Keluar
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="wl-home-btn is-outline is-compact">
                Masuk
              </Link>
              <Link to="/register" className="wl-home-btn is-solid is-compact">
                Daftar
              </Link>
            </>
          )}

          <button
            ref={mobileToggleRef}
            type="button"
            className="wl-mobile-menu-btn"
            aria-expanded={mobileMenuOpen}
            aria-controls="wl-mobile-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? 'TUTUP' : 'MENU'}
          </button>
        </div>
      </div>

      {isHome && (
        <div className="wl-scroll-rail" aria-hidden="true">
          <div className="wl-scroll-rail-fill" />
        </div>
      )}

      {mobileMenuOpen && (
        <nav id="wl-mobile-drawer" className="wl-mobile-drawer" aria-label="Navigasi seluler">
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            Beranda
          </Link>
          <Link to="/event" onClick={() => setMobileMenuOpen(false)}>
            Event
          </Link>
          <Link to="/rutinan" onClick={() => setMobileMenuOpen(false)}>
            Rutinan
          </Link>
          <a href={sectionHref('#agenda')} onClick={() => setMobileMenuOpen(false)}>
            Agenda
          </a>
          <Link to="/galeri" onClick={() => setMobileMenuOpen(false)}>
            Galeri
          </Link>
          <a href={sectionHref('#gabung')} onClick={() => setMobileMenuOpen(false)}>
            Gabung
          </a>
          <div className="wl-mobile-drawer-account">
            {user ? (
              <>
                <span className="wl-mobile-user-label">
                  {user.name} ({user.role || 'member'})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="wl-home-btn is-outline is-compact"
                >
                  Keluar
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="wl-home-btn is-outline is-compact" onClick={() => setMobileMenuOpen(false)}>
                  Masuk
                </Link>
                <Link to="/register" className="wl-home-btn is-solid is-compact" onClick={() => setMobileMenuOpen(false)}>
                  Daftar
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}

export default SiteHeader;
