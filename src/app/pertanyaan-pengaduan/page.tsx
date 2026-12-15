import type { Metadata } from "next";
import {
  getPertanyaanFaculties,
  PertanyaanPengaduanView,
} from "@/features/pertanyaan-pengaduan";
import { getFaq } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "Pertanyaan & Pengaduan",
  description:
    "Sarana pertanyaan, pengaduan, keluhan, dan aspirasi mahasiswa KIP-K UNJ melalui delegasi KIF fakultas.",
};

export default async function PertanyaanPengaduanPage() {
  const [faculties, faqItems] = await Promise.all([
    getPertanyaanFaculties(),
    getFaq(),
  ]);
  return <PertanyaanPengaduanView faculties={faculties} faqItems={faqItems} />;
}
