import AdminLayout from '../../components/admin/AdminLayout';

function AdminMembersPage() {
  return (
    <AdminLayout
      title="Kelola member"
      subtitle="Daftar akun pelari yang terdaftar di sistem WebLari beserta pengaturan peran admin atau member."
    >
      <section className="wl-admin-panel" aria-labelledby="list-member-heading">
        <h2 id="list-member-heading" className="wl-admin-panel-title">
          Daftar akun terdaftar
        </h2>

        <div className="wl-admin-table-wrap">
          <table className="wl-admin-table">
            <thead>
              <tr>
                <th scope="col">Nama</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col">Aksi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="wl-admin-empty-cell">
                  [BELUM TERHUBUNG KE API MEMBER] Daftar member asli akan tampil saat endpoint GET /api/admin/members dibuat.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}

export default AdminMembersPage;
