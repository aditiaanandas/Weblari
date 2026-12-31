import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { GALLERY_ITEMS } from '../../data/galleryItems';
import SiteHeader from '../../components/layout/SiteHeader';
import GalleryLightbox from '../../components/gallery/GalleryLightbox';
import './GalleryPage.css';

function GalleryPage() {
  const shellRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(null);

  useScrollReveal(shellRef);

  return (
    <div ref={shellRef} className="wl-archive-shell">
      <a href="#main-content" className="wl-skip-link">
        Langsung ke galeri foto
      </a>

      <SiteHeader />

      <main id="main-content" className="wl-archive-main" tabIndex={-1}>
        <div className="wl-archive-header">
          <div>
            <h1 className="wl-archive-title" data-reveal="wipe">
              Galeri komunitas
            </h1>
            <p className="wl-section-lead">Kumpulan foto kegiatan lari dari pemanasan sampai pendinginan. Klik salah satu foto untuk membuka tampilan penuh.</p>
          </div>
          <p className="wl-gallery-note">Ilustrasi suasana kegiatan. Dokumentasi asli dari setiap event dan rutinan akan tampil otomatis di sini setelah fitur unggahan aktif.</p>
        </div>

        <div className="wl-archive-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure key={item.id} className="wl-gallery-item" data-reveal="row" style={{ '--stagger-i': idx % 3 }}>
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
      </main>

      <footer className="wl-guest-footer">
        <span className="wl-footer-brand">WEBLARI</span>
        <div className="wl-footer-links">
          <Link to="/">Beranda</Link>
          <Link to="/galeri">Galeri</Link>
          <Link to="/login">Masuk</Link>
          <Link to="/register">Daftar</Link>
        </div>
      </footer>

      <GalleryLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </div>
  );
}

export default GalleryPage;
