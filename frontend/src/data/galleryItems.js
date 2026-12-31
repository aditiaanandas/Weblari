import heroRunningDawn from "../assets/hero-running-dawn.jpg";
import heroStreetPredawn from "../assets/hero-street-predawn.jpg";
import heroTrackCooldown from "../assets/hero-track-cooldown.jpg";
import galleryWarmup from "../assets/gallery-warmup.jpg";
import galleryRecovery from "../assets/gallery-recovery.jpg";

// Shared local illustration items until GET /api/gallery is connected.
export const GALLERY_ITEMS = [
  {
    id: "warmup",
    src: galleryWarmup,
    width: 1152,
    height: 864,
    phase: "Pre-Running",
    title: "Pemanasan sebelum mulai",
    caption:
      "Ilustrasi sesi peregangan dan persiapan ringan di area luar stadion sebelum lari bersama dimulai.",
    alt: "Lima pelari melakukan pemanasan dan peregangan kaki di area luar stadion pada pagi hari",
    span: "is-wide",
  },
  {
    id: "track",
    src: heroRunningDawn,
    width: 1344,
    height: 756,
    phase: "Running",
    title: "Lintasan fajar",
    caption:
      "Ilustrasi kelompok lari menjaga ritme bersama di tikungan lintasan saat suasana pagi masih tenang.",
    alt: "Empat pelari berlari bersama di tikungan lintasan stadion saat fajar",
    span: "is-narrow",
  },
  {
    id: "street",
    src: heroStreetPredawn,
    width: 1344,
    height: 756,
    phase: "Rutinan",
    title: "Lari jalanan pagi",
    caption:
      "Ilustrasi sesi rutinan tanpa form pendaftaran di jalanan kota yang rindang sebelum aktivitas padat.",
    alt: "Lima pelari berlari dalam formasi di jalan beraspal rindang saat pagi berkabut",
    span: "is-narrow",
  },
  {
    id: "recovery",
    src: galleryRecovery,
    width: 1152,
    height: 864,
    phase: "Post-Running",
    title: "Pendinginan dan obrolan",
    caption:
      "Ilustrasi momen istirahat dan kebersamaan anggota komunitas setelah menyelesaikan sesi lari pagi.",
    alt: "Empat pelari beristirahat dan berbincang di bangku taman seusai lari pagi",
    span: "is-wide",
  },
  {
    id: "cooldown",
    src: heroTrackCooldown,
    width: 1344,
    height: 756,
    phase: "Post-Running",
    title: "Jalan santai di lintasan",
    caption:
      "Ilustrasi pendinginan sambil berjalan santai bersama di tepi lintasan ketika matahari mulai terbit.",
    alt: "Empat pelari berjalan santai untuk pendinginan di tepi lintasan saat matahari terbit",
    span: "is-narrow",
  },
];
