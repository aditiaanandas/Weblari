import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './AdminLayout.css';

const ADMIN_NAV = [
  { to: '/admin', label: 'Ringkasan', end: true },
  { to: '/admin/event', label: 'Event' },
  { to: '/admin/rutinan', label: 'Jadwal Rutinan' },
  { to: '/admin/galeri', label: 'Galeri' },
  { to: '/admin/member', label: 'Member' },
];

function AdminLayout({ title, subtitle, actions, children }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const toggleRef = useRef(null);

  const isActive = (item) => (item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(`${item.to}/`));

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <div className="wl-admin-shell">
      <a href="#admin-main" className="wl-skip-link">
        Langsung ke konten admin
      </a>

      {/* MOBILE TOP BAR */}
      <header className="wl-admin-mobile-bar">
        <Link to="/admin" className="wl-admin-wordmark">
          WEBLARI <em>ADMIN</em>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="wl-mobile-menu-btn"
          aria-expanded={drawerOpen}
          aria-controls="wl-admin-drawer"
          aria-label={drawerOpen ? 'Tutup menu admin' : 'Buka menu admin'}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          {drawerOpen ? 'TUTUP' : 'MENU'}
        </button>
      </header>

      {/* SIDEBAR (DESKTOP PERSISTENT, MOBILE DRAWER) */}
      <aside id="wl-admin-drawer" className={`wl-admin-sidebar ${drawerOpen ? 'is-open' : ''}`} aria-label="Navigasi panel pengurus">
        <div className="wl-admin-sidebar-top">
          <Link to="/admin" className="wl-admin-wordmark" onClick={() => setDrawerOpen(false)}>
            WEBLARI <em>ADMIN</em>
          </Link>
        </div>

        <nav className="wl-admin-nav" aria-label="Menu pengelolaan">
          <span className="wl-admin-nav-group">Pengelolaan</span>
          {ADMIN_NAV.map((item) => {
            const active = isActive(item);
            return (
              <Link key={item.to} to={item.to} aria-current={active ? 'page' : undefined} className={`wl-admin-nav-link ${active ? 'is-active' : ''}`} onClick={() => setDrawerOpen(false)}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="wl-admin-sidebar-bottom">
          <Link to="/" className="wl-admin-util-link" onClick={() => setDrawerOpen(false)}>
            Lihat situs publik
          </Link>
          {user && (
            <button type="button" className="wl-admin-util-btn" onClick={logout}>
              Keluar ({user.name})
            </button>
          )}
        </div>
      </aside>

      {/* WORKSPACE */}
      <main id="admin-main" className="wl-admin-main" tabIndex={-1}>
        <p className="wl-admin-preview-note" role="note">
          [MODE PRATINJAU UI] Data belum tersambung ke endpoint admin Laravel. Proteksi role admin akan diaktifkan bersama integrasi API.
        </p>

        <div className="wl-admin-page-head">
          <div>
            <h1 className="wl-admin-title">{title}</h1>
            {subtitle && <p className="wl-admin-subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="wl-admin-head-actions">{actions}</div>}
        </div>

        {children}
      </main>
    </div>
  );
}

export default AdminLayout;
