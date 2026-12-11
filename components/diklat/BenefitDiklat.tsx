"use client";

import { FiAward, FiBookOpen, FiMap, FiMic, FiTrendingUp, FiUsers } from "react-icons/fi";


export default function BenefitDiklat() {
  const benefits = [
    {
      no: "01",
      icon: FiBookOpen,
      warna: "orange",
      judul: "Materi Kepenulisan dan Riset",
      deskripsi: "Pengenalan dasar penelitian, kepenulisan ilmiah, penalaran, dan metodologi penelitian."
    },
    {
      no: "02",
      icon: FiMic,
      warna: "brown",
      judul: "Pengembangan Kemampuan Public Speaking",
      deskripsi: "Melatih kemampuan menyampaikan gagasan, berdiskusi, dan melakukan presentasi."
    },
    {
      no: "03",
      icon: FiMap,
      warna: "orange",
      judul: "Outbound dan Team Building",
      deskripsi: "Kegiatan yang membantu peserta membangun kerja sama, komunikasi, dan solidaritas."
    },
    {
      no: "04",
      icon: FiUsers,
      warna: "brown",
      judul: "Relasi Baru",
      deskripsi: "Kesempatan untuk mengenal teman-teman baru yang memiliki semangat belajar dan berkembang bersama."
    },
    {
      no: "05",
      icon: FiTrendingUp,
      warna: "orange",
      judul: "Penerapan Nilai #ADIK",
      deskripsi: "Memahami dan menghidupkan nilai Adaptif, Dedikatif, Inklusif, dan Kreatif dalam setiap kegiatan."
    },
    {
      no: "06",
      icon: FiAward, // PERBAIKAN: Mengembalikan properti icon ke emoji semula
      warna: "brown", // PERBAIKAN: Mengembalikan properti warna yang sempat hilang
      judul: "Sertifikat Resmi",
      deskripsi: "Sertifikat keikutsertaan sebagai bentuk apresiasi atas partisipasi peserta."
    },
  ];

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Yang Kamu Dapat
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Yang Akan Kamu Dapatkan
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Bekal Untuk Perjalanan Selanjutnya.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {benefits.map((item) => (
            <div
              key={item.no}
              className={`editorial-info-card group relative overflow-hidden bg-white rounded-[2rem] p-8 border transition-all duration-300 hover:-translate-y-1
              ${item.warna === "orange"
                ? "border-gray-100 hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                : "border-gray-100 hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"}`}
            >
              {/* Overlay Warna saat Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${item.warna === "orange" ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

              <div className="relative z-10 flex items-center justify-between mb-6">
                {/* Icon Wadah Minimalis Outline-Only */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-2 bg-transparent transition-all duration-300
                  ${item.warna === "orange"
                    ? "border-[#3D6045]/20 group-hover:border-[#3D6045] group-hover:shadow-md group-hover:shadow-[#3D6045]/10"
                    : "border-[#0D3039]/20 group-hover:border-[#0D3039] group-hover:shadow-md group-hover:shadow-[#0D3039]/10"
                  }`}
                >
                  <item.icon aria-hidden="true" className="editorial-icon" />
                </div>

                {/* Big Number Indicator */}
                <span className={`text-4xl font-black opacity-10 select-none transition-colors duration-300 ${
                  item.warna === "orange" ? "text-[#3D6045]" : "text-[#0D3039]"
                }`}>
                  {item.no}
                </span>
              </div>

              <h3 className="relative z-10 font-extrabold text-[#0D3039] text-lg mb-3">{item.judul}</h3>
              <p className="relative z-10 text-gray-500 leading-relaxed text-sm font-medium min-h-[4.5rem]">{item.deskripsi}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
