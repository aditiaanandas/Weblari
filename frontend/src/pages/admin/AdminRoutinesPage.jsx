import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';

function AdminRoutinesPage() {
  return (
    <AdminLayout
      title="Jadwal rutinan"
      subtitle="Daftar jadwal lari mingguan tanpa form pendaftaran yang dibagikan kepada komunitas."
      actions={
        <Link to="/admin/rutinan/baru" className="wl-admin-btn-primary">
          + Tambah jadwal
        </Link>
      }
    >
      <section className="wl-admin-panel" aria-labelledby="list-routine-heading">
        <h2 id="list-routine-heading" className="wl-admin-panel-title">
          Daftar jadwal aktif
        </h2>
        <div className="wl-admin-table-wrap">
          <table className="wl-admin-table">
            <thead>
              <tr>
                <th scope="col">Hari</th>
                <th scope="col">Jam</th>
                <th scope="col">Titik Kumpul</th>
                <th scope="col">Pace</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="wl-admin-empty-cell">
                  [BELUM ADA JADWAL] Daftar akan terisi otomatis saat endpoint /api/admin/routines aktif.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminRoutinesPage;
