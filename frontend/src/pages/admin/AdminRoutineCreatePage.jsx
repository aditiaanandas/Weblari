import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';

function AdminRoutineCreatePage() {
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [pace, setPace] = useState('');
  const [notes, setNotes] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [notice, setNotice] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice(
      `Pratinjau jadwal valid (${day || 'Hari'}). Penyimpanan ke database aktif setelah API /api/admin/routines dibuat.`,
    );
  };

  return (
    <AdminLayout
      title="Tambah jadwal rutinan"
      subtitle="Buat jadwal lari mingguan tanpa form pendaftaran untuk ditampilkan di halaman publik /rutinan."
      actions={
        <Link to="/admin/rutinan" className="wl-admin-btn-secondary">
          Kembali ke daftar jadwal
        </Link>
      }
    >
      <section className="wl-admin-panel" aria-labelledby="form-routine-heading">
        <h2 id="form-routine-heading" className="wl-admin-panel-title">
          Informasi jadwal
        </h2>

        {notice && (
          <p className="wl-admin-notice" role="status">
            {notice}
          </p>
        )}

        <form className="wl-admin-form" onSubmit={handleSubmit}>
          <div className="wl-admin-form-grid">
            <div className="wl-admin-field">
              <label htmlFor="rt-day">Hari</label>
              <input
                id="rt-day"
                className="wl-admin-input"
                type="text"
                placeholder="Contoh: Selasa & Jumat"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="rt-time">Jam kumpul</label>
              <input
                id="rt-time"
                className="wl-admin-input"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="rt-location">Titik kumpul</label>
              <input
                id="rt-location"
                className="wl-admin-input"
                type="text"
                placeholder="Lokasi mulai lari"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>

            <div className="wl-admin-field">
              <label htmlFor="rt-pace">Target pace</label>
              <input
                id="rt-pace"
                className="wl-admin-input"
                type="text"
                placeholder="Contoh: Santai / bebas"
                value={pace}
                onChange={(e) => setPace(e.target.value)}
              />
            </div>

            <div className="wl-admin-field is-full">
              <label htmlFor="rt-notes">Catatan tambahan (opsional)</label>
              <textarea
                id="rt-notes"
                className="wl-admin-textarea"
                placeholder="Informasi singkat untuk peserta yang hadir"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <label className="wl-admin-check">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            <span>Tampilkan jadwal ini di halaman publik /rutinan</span>
          </label>

          <button type="submit" className="wl-admin-btn-primary">
            Simpan jadwal (pratinjau)
          </button>
        </form>
      </section>
    </AdminLayout>
  );
}

export default AdminRoutineCreatePage;
