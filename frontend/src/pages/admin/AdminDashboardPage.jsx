import { Link } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';

const ADMIN_TASKS = [
  {
    num: '01',
    to: '/admin/event',
    title: 'Event',
    desc: 'Tambah dan edit event komunitas, upload file rute GPX, foto event, daftar juara, dan sponsor.',
  },
  {
    num: '02',
    to: '/admin/rutinan',
    title: 'Jadwal Rutinan',
    desc: 'Kelola jadwal lari mingguan tanpa form pendaftaran serta atur status aktif atau nonaktif.',
  },
  {
    num: '03',
    to: '/admin/galeri',
    title: 'Galeri Foto',
    desc: 'Unggah dokumentasi komunitas dan pilih foto yang tampil sebagai highlight di halaman utama.',
  },
  {
    num: '04',
    to: '/admin/member',
    title: 'Kelola Member',
    desc: 'Tinjau daftar akun terdaftar, ubah peran admin atau member, dan kelola status keanggotaan.',
  },
];

function AdminDashboardPage() {
  return (
    <AdminLayout
      title="Ringkasan pengurus"
      subtitle="Pilih modul pengelolaan untuk memperbarui event, jadwal rutinan, dokumentasi galeri, dan data member WebLari."
      actions={
        <Link to="/event/pratinjau" className="wl-detail-inline-link">
          Pratinjau detail event
        </Link>
      }
    >
      <section className="wl-admin-grid" aria-label="Pintasan modul pengelolaan">
        {ADMIN_TASKS.map((task) => (
          <Link key={task.to} to={task.to} className="wl-admin-task-link">
            <span className="wl-admin-task-num">{task.num}</span>
            <strong>{task.title}</strong>
            <span>{task.desc}</span>
          </Link>
        ))}
      </section>
    </AdminLayout>
  );
}

export default AdminDashboardPage;
