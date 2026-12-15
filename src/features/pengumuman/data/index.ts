import { withWhatsappGreeting } from "@/utils/whatsapp";
import type { PageHeroContent, Pengumuman } from "../types";

/**
 * Indonesian copy verbatim from docs/figma-specs/missing-pages-spec.md
 * (/pengumuman, frame 224:1972). Button links come from the Forkip HAK
 * handoff (Daftar Cacat Website, 15 Des 2026).
 */

const hasilVerifHref =
  "https://drive.google.com/drive/folders/1Bkm7t0aaFfvfZB8kXLc79dowJiVV-s8w?usp=sharing";
const suratVerifHref =
  "https://drive.google.com/file/d/1BE_N8mQp0JrX2hKaSmsMoJhcV8MsU68D/view?usp=sharing";

export const pengumumanHero: PageHeroContent = {
  breadcrumbLabel: "Pengumuman",
  title: "Pengumuman",
  subtitle:
    "Pusat informasi resmi KIP-K Universitas Negeri Jakarta. Halaman ini berfungsi sebagai kanal komunikasi utama untuk pengumuman, panduan, dan pembaruan kebijakan bagi seluruh mahasiswa dan calon mahasiswa KIP-K UNJ.",
};

export const pengumumanList: readonly Pengumuman[] = [
  {
    id: "hasil-verifikasi-snbp-eligible",
    tag: "Eligible",
    title: "Pengumuman Hasil Verifikasi Berkas KIPK Jalur SNBP (Eligible)",
    photoLabel: "pengumuman",
    image: "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-02.webp",
    paragraphs: [
      "Sehubungan dengan telah selesainya rangkaian proses verifikasi data dan pemberkasan fisik bagi calon penerima KIP Kuliah jalur Seleksi Nasional Berbasis Prestasi (SNBP) yang dilaksanakan pada 6 – 10 April 2026 di Aula Latief Hendraningrat, Gedung Dewi Sartika, Kampus A UNJ, Pengelola KIPK UNJ resmi merilis daftar mahasiswa yang dinyatakan “LOLOS”",
    ],
    lines: [
      "Silakan klik tombol di bawah untuk bertanya dan akses surat hasil verifikasi berkas KIPK jalur SNBP 2026",
    ],
    note: "Note: Jika nama tidak tercantum di dalam surat, harap cek status KIPK di SIUKAT dengan melengkapi data SIUKAT terlebih dahulu.",
    buttons: [
      // KIF narahubung live on the per-faculty contact page, not one number.
      {
        label: "Narahubung KIF Forkip UNJ",
        variant: "outline",
        href: "/pertanyaan-pengaduan",
      },
      {
        label: "Hasil Verif KIPK UNJ 2026",
        variant: "gold",
        href: hasilVerifHref,
      },
    ],
  },
  {
    id: "verifikasi-berkas-snbp",
    tag: "Pengumuman",
    title: "Verifikasi Berkas KIPK Jalur SNBP",
    photoLabel: "pengumuman",
    image: "/images/Verifikasi KIPK/SNBP/verifikasi-kipk-snbp-01.webp",
    paragraphs: [
      "Forum KIPK UNJ menginformasikan bahwa proses verifikasi data bagi calon penerima KIP Kuliah melalui jalur Seleksi Nasional Berbasis Prestasi (SNBP) akan segera dilaksanakan. Kegiatan ini bertujuan untuk memastikan validitas data serta kelengkapan berkas administrasi calon mahasiswa.",
    ],
    detailIntro: "Catat detail pelaksanaan secara offline pada:",
    details: [
      { label: "Tanggal", value: "6 – 10 April 2026" },
      {
        label: "Tempat",
        value: "Aula Latief Hendraningrat, Gedung Dewi Sartika, Kampus A UNJ",
      },
      { label: "Waktu", value: "08.00 - 15.00 WIB" },
    ],
    lines: [
      "Pastikan seluruh berkas fisik telah disiapkan sesuai dengan ketentuan yang berlaku. Jangan sampai terlewat!",
      "Jangan lupa follow Instagram @forkipunj.official. Jika ada pertanyaan silakan klik tombol di bawah.",
    ],
    buttons: [
      {
        label: "Narahubung 1",
        variant: "outline",
        href: withWhatsappGreeting("https://wa.me/6285695168490"),
      },
      {
        label: "Narahubung 2",
        variant: "outline",
        href: withWhatsappGreeting("https://wa.me/6285216990137"),
      },
      {
        label: "Surat Verif KIPK UNJ 2026",
        variant: "gold",
        href: suratVerifHref,
      },
    ],
  },
];
