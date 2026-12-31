import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';

let nextCategoryKey = 2;

function AdminEventCreatePage() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState('upcoming');
  const [categories, setCategories] = useState([
    { key: 1, distance: '5K', startFinish: '', gpxName: '' },
  ]);
  const [notice, setNotice] = useState('');

  const updateCategory = (key, field, value) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.key === key ? { ...cat, [field]: value } : cat)),
    );
  };

  const addCategory = () => {
    const key = nextCategoryKey++;
    setCategories((prev) => [...prev, { key, distance: '', startFinish: '', gpxName: '' }]);
  };

  const removeCategory = (key) => {
    setCategories((prev) => (prev.length > 1 ? prev.filter((cat) => cat.key !== key) : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const list = categories.map((c) => c.distance.trim()).filter(Boolean).join(', ');
    setNotice(
      `Pratinjau event valid (${title || 'Event'} | ${list || 'Tanpa kategori'}). Penyimpanan ke database aktif setelah API /api/admin/events dibuat.`,
    );
  };

  return (
    <AdminLayout
      title="Tambah event baru"
      subtitle="Isi informasi dasar event serta kategori jarak dan file rute GPX masing-masing."
      actions={
        <Link to="/admin/event" className="wl-admin-btn-secondary">
          Kembali ke daftar event
        </Link>
      }
    >
      <section className="wl-admin-panel" aria-labelledby="form-event-heading">
        <h2 id="form-event-heading" className="wl-admin-panel-title">
          Informasi event
        </h2>

        {notice && (
          <p className="wl-admin-notice" role="status">
            {notice}
          </p>
        )}

        <form className="wl-admin-form" onSubmit={handleSubmit}>
          <div className="wl-admin-form-grid">
            <div className="wl-admin-field">
              <label htmlFor="ev-title">Judul event</label>
              <input
                id="ev-title"
                className="wl-admin-input"
                type="text"
                placeholder="Nama event komunitas"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="ev-date">Tanggal pelaksanaan</label>
              <input
                id="ev-date"
                className="wl-admin-input"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="ev-location">Lokasi / Titik kumpul</label>
              <input
                id="ev-location"
                className="wl-admin-input"
                type="text"
                placeholder="Lokasi kumpul peserta"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="ev-status">Status event</label>
              <select
                id="ev-status"
                className="wl-admin-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="upcoming">Upcoming</option>
                <option value="completed">Selesai / Rekap</option>
              </select>
            </div>
          </div>

          <div className="wl-cat-builder">
            <div className="wl-cat-builder-head">
              <h3>Kategori jarak &amp; rute GPX</h3>
              <button type="button" className="wl-admin-btn-secondary" onClick={addCategory}>
                + Tambah jarak &amp; rute
              </button>
            </div>

            <div className="wl-cat-list">
              {categories.map((cat, idx) => (
                <div key={cat.key} className="wl-cat-row">
                  <div className="wl-admin-field">
                    <label htmlFor={`cat-dist-${cat.key}`}>Jarak #{idx + 1}</label>
                    <input
                      id={`cat-dist-${cat.key}`}
                      className="wl-admin-input"
                      type="text"
                      placeholder="Mis. 5K / 10K / 21K"
                      value={cat.distance}
                      onChange={(e) => updateCategory(cat.key, 'distance', e.target.value)}
                      required
                    />
                  </div>

                  <div className="wl-admin-field">
                    <label htmlFor={`cat-start-${cat.key}`}>Start / Finish</label>
                    <input
                      id={`cat-start-${cat.key}`}
                      className="wl-admin-input"
                      type="text"
                      placeholder="Titik mulai & selesai"
                      value={cat.startFinish}
                      onChange={(e) => updateCategory(cat.key, 'startFinish', e.target.value)}
                    />
                  </div>

                  <div className="wl-admin-field">
                    <label htmlFor={`cat-gpx-${cat.key}`}>File GPX (opsional)</label>
                    <input
                      id={`cat-gpx-${cat.key}`}
                      className="wl-admin-input"
                      type="file"
                      accept=".gpx,application/gpx+xml,text/xml"
                      onChange={(e) =>
                        updateCategory(cat.key, 'gpxName', e.target.files?.[0]?.name || '')
                      }
                    />
                    {cat.gpxName && <span className="wl-admin-task-num">{cat.gpxName}</span>}
                  </div>

                  <button
                    type="button"
                    className="wl-admin-btn-remove"
                    disabled={categories.length === 1}
                    aria-label={`Hapus kategori jarak ${cat.distance || idx + 1}`}
                    onClick={() => removeCategory(cat.key)}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="wl-admin-btn-primary">
            Simpan event (pratinjau)
          </button>
        </form>
      </section>
    </AdminLayout>
  );
}

export default AdminEventCreatePage;
