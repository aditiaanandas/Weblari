import { useState } from 'react';
import { GALLERY_ITEMS } from '../../data/galleryItems';
import AdminLayout from '../../components/admin/AdminLayout';

function AdminGalleryPage() {
  const [title, setTitle] = useState('');
  const [phase, setPhase] = useState('Rutinan');
  const [fileName, setFileName] = useState('');
  const [featured, setFeatured] = useState(false);
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice(
      `Pratinjau unggahan valid (${title || 'Foto'}). Upload file aktif setelah API /api/admin/gallery dibuat.`,
    );
  };

  return (
    <AdminLayout
      title="Galeri foto"
      subtitle="Unggah foto dokumentasi kegiatan dan tandai maksimal 4 foto pilihan yang tampil di halaman utama."
    >
      <section className="wl-admin-panel" aria-labelledby="form-gallery-heading">
        <h2 id="form-gallery-heading" className="wl-admin-panel-title">
          Unggah foto baru
        </h2>

        {notice && (
          <p className="wl-admin-notice" role="status">
            {notice}
          </p>
        )}

        <form className="wl-admin-form" onSubmit={handleSubmit}>
          <div className="wl-admin-form-grid">
            <div className="wl-admin-field">
              <label htmlFor="gl-title">Judul foto</label>
              <input
                id="gl-title"
                className="wl-admin-input"
                type="text"
                placeholder="Judul singkat dokumentasi"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="gl-phase">Label kegiatan</label>
              <select
                id="gl-phase"
                className="wl-admin-select"
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
              >
                <option value="Rutinan">Rutinan</option>
                <option value="Event">Event</option>
                <option value="Pre-Running">Pre-Running</option>
                <option value="Running">Running</option>
                <option value="Post-Running">Post-Running</option>
              </select>
            </div>

            <div className="wl-admin-field is-full">
              <label htmlFor="gl-file">File gambar</label>
              <input
                id="gl-file"
                className="wl-admin-input"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || '')}
                required
              />
              {fileName && <span className="wl-admin-task-num">Dipilih: {fileName}</span>}
            </div>
          </div>

          <label className="wl-admin-check">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            <span>Tampilkan di highlight Galeri halaman utama</span>
          </label>

          <button type="submit" className="wl-admin-btn-primary">
            Unggah foto (pratinjau)
          </button>
        </form>
      </section>

      <section className="wl-admin-panel" aria-labelledby="list-gallery-heading">
        <h2 id="list-gallery-heading" className="wl-admin-panel-title">
          Aset foto saat ini (lokal)
        </h2>
        <div className="wl-admin-gallery-mini">
          {GALLERY_ITEMS.map((item) => (
            <div key={item.id} className="wl-admin-gallery-card">
              <img
                src={item.src}
                width={item.width}
                height={item.height}
                alt={item.alt}
                loading="lazy"
                decoding="async"
              />
              <div>
                <span>{item.phase}</span>
                <strong>{item.title}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminGalleryPage;
