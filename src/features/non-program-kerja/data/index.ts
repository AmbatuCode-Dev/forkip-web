import type { NonProgramItem, PageHeroContent } from "../types";

export const nonProgramHero: PageHeroContent = {
  breadcrumbLabel: "Non Program Kerja",
  title: "Non Program Kerja Forkip UNJ 2026",
  description:
    "Daftar kegiatan di luar program kerja 2026 disusun berdasarkan Anggaran Dasar dan Anggaran Rumah Tangga (AD/ART) Forum KIP-K Universitas Negeri Jakarta.",
};

/** Pelatihan Anggota KIF: one Drive folder holds both archive and report. */
const pelatihanKifDriveHref =
  "https://drive.google.com/drive/folders/1OzFCdnKdHf3wDh07P7r9q6jZM_wCzTM7?usp=sharing";

export const nonProgramItems: readonly NonProgramItem[] = [
  {
    title: "Pelatihan Anggota KIF",
    photoLabel: "Pelatihan Anggota KIF",
    photoVariant: 1,
    body: "Pelatihan ini membekali staf KIF dengan pemahaman tentang tanggung jawab mereka sebagai penghubung informasi di tingkat fakultas. Peserta mempelajari alur koordinasi untuk menyampaikan informasi, menghimpun aspirasi, dan menindaklanjuti kendala mahasiswa. Kegiatan ini dilaksanakan pada 21 Februari 2026.",
    archiveHref: pelatihanKifDriveHref,
    reportHref: pelatihanKifDriveHref,
  },
  {
    title: "KANTIN (Kumpul Rutin)",
    photoLabel: "KANTIN (Kumpul Rutin)",
    photoVariant: 2,
    // [BELUM ADA] archive/report links.
  },
  {
    title: "Diskusi Birokrat",
    photoLabel: "Diskusi Birokrat",
    photoVariant: 3,
    // [BELUM ADA] archive/report links.
  },
];
