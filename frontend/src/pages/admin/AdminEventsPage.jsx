import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';

function AdminEventsPage() {
  return (
    <AdminLayout
      title="Event"
      subtitle="Daftar seluruh event komunitas yang dibuat pengurus."
      actions={
        <Link to="/admin/event/baru" className="wl-admin-btn-primary">
          + Tambah event
        </Link>
      }
    >
      <section className="wl-admin-panel" aria-labelledby="list-event-heading">
        <h2 id="list-event-heading" className="wl-admin-panel-title">
          Daftar event
        </h2>
        <div className="wl-admin-table-wrap">
          <table className="wl-admin-table">
            <thead>
              <tr>
                <th scope="col">Judul</th>
                <th scope="col">Tanggal</th>
                <th scope="col">Kategori</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={4} className="wl-admin-empty-cell">
                  [BELUM ADA EVENT] Daftar akan terisi otomatis saat endpoint /api/admin/events aktif.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminEventsPage;
