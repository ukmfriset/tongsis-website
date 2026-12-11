"use client";

import { FiArrowRight, FiBookOpen, FiEdit3, FiFileText, FiPenTool } from "react-icons/fi";


import Link from "next/link";

export default function WorksOprec() {
  const categories = [
    { icon: FiFileText, warna: "orange", judul: "Artikel", deskripsi: "Tulisan yang membahas berbagai isu sosial dan akademik dengan sudut pandang mahasiswa." },
    { icon: FiBookOpen, warna: "brown", judul: "Cerpen", deskripsi: "Cerita yang lahir dari ide, pengalaman, dan cara pandang mahasiswa." },
    { icon: FiEdit3, warna: "orange", judul: "Essay", deskripsi: "Tulisan kritis yang menyampaikan gagasan, argumen, dan perspektif baru." },
    { icon: FiPenTool, warna: "brown", judul: "Puisi", deskripsi: "Ruang untuk mengekspresikan ide dan perasaan melalui kata-kata." },
  ];

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Hasil Karya
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Apa Yang Kita Hasilkan?<br/>Bukan hanya tugas kuliah
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Anggota UKM-F Riset aktif menciptakan karya berupa tulisan ilmiah, esai, cerita, hingga karya kreatif lainnya.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {categories.map((item) => (
            <div
              key={item.judul}
              className={`editorial-info-card group relative overflow-hidden bg-white rounded-[2rem] p-8 border transition-all duration-300 hover:-translate-y-1
              ${item.warna === "orange"
                ? "border-gray-100 hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                : "border-gray-100 hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"}`}
            >
              {/* Overlay Transparan saat Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${item.warna === "orange" ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

              {/* Wadah Icon Minimalis (Outline-Only) */}
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-2 bg-transparent transition-all duration-300 mb-6
                ${item.warna === "orange"
                  ? "border-[#3D6045]/20 group-hover:border-[#3D6045] group-hover:shadow-md group-hover:shadow-[#3D6045]/10"
                  : "border-[#0D3039]/20 group-hover:border-[#0D3039] group-hover:shadow-md group-hover:shadow-[#0D3039]/10"
                }`}
              >
                <item.icon aria-hidden="true" className="editorial-icon" />
              </div>

              <h3 className="relative z-10 font-extrabold text-[#0D3039] text-lg mb-2">{item.judul}</h3>
              <p className="relative z-10 text-sm text-gray-500 leading-relaxed font-medium min-h-[4rem]">{item.deskripsi}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="https://ukmfriset.or.id/karya"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3D6045] to-[#294735] px-8 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#3D6045]/20 transition-all hover:scale-105 hover:shadow-[#3D6045]/30"
          >
            Lihat Semua Karya <span><FiArrowRight aria-hidden="true" className="editorial-icon" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
