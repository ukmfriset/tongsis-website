"use client";

import { FiAward, FiCompass, FiFolder, FiGlobe, FiHeart, FiTrendingUp } from "react-icons/fi";


export default function WhyJoinOprec() {
  const reasons = [
    {
      no: "01",
      icon: FiTrendingUp,
      warna: "orange",
      judul: "Belajar Riset Dari Awal",
      deskripsi: "Belum pernah membuat karya ilmiah? Tidak masalah. Kamu akan belajar mulai dari dasar: mencari ide, menyusun penelitian, menulis, hingga mempresentasikan karya."
    },
    {
      no: "02",
      icon: FiAward,
      warna: "brown",
      judul: "Peluang Mengembangkan Prestasi",
      deskripsi: "LKTI, PKM, essay competition — kita ikut semua, dan selalu ada senior + pembina yang siap nemenin prosesnya."
    },
    {
      no: "03",
      icon: FiGlobe,
      warna: "orange",
      judul: "Relasi Yang Berkembang",
      deskripsi: "Bangun koneksi dengan teman seperjuangan, senior, alumni, dan orang-orang yang bisa membuka perspektif baru untuk masa depanmu."
    },
    {
      no: "04",
      icon: FiHeart,
      warna: "brown",
      judul: "Lingkungan Untuk Bertumbuh",
      deskripsi: "Tempat untuk bertanya, mencoba, dan belajar tanpa takut salah. Karena setiap proses punya cerita."
    },
    {
      no: "05",
      icon: FiCompass,
      warna: "orange",
      judul: "Pengalaman Organisasi Nyata",
      deskripsi: "Belajar mengelola program, bekerja dalam tim, mengambil keputusan, dan mengembangkan kemampuan kepemimpinan."
    },
    {
      no: "06",
      icon: FiFolder,
      warna: "brown",
      judul: "Portofolio Untuk Masa Depan",
      deskripsi: "Setiap pengalaman, karya, dan kegiatan bisa menjadi bagian dari perjalanan akademik serta profesional kamu."
    },
  ];

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Kenapa Harus Gabung?
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Apakah Ini Worth It?
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Bukan cuma tentang organisasi. Ini tentang pengalaman yang bisa kamu bawa setelah lulus.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {reasons.map((item) => (
            <div
              key={item.no}
              className={`editorial-info-card group relative overflow-hidden bg-white rounded-[2rem] p-8 border transition-all duration-300 hover:-translate-y-1
              ${item.warna === "orange"
                ? "border-gray-100 hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                : "border-gray-100 hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"}`}
            >
              {/* Overlay Tipis di Latar Belakang Kartu saat Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${item.warna === "orange" ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

              <div className="relative z-10 flex items-center justify-between mb-6">
                {/* Icon Wadah Minimalis dengan Border/Outline Saja */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-2 bg-transparent transition-all duration-300
                  ${item.warna === "orange"
                    ? "border-[#3D6045]/20 group-hover:border-[#3D6045] group-hover:shadow-md group-hover:shadow-[#3D6045]/10"
                    : "border-[#0D3039]/20 group-hover:border-[#0D3039] group-hover:shadow-md group-hover:shadow-[#0D3039]/10"
                  }`}
                >
                  <item.icon aria-hidden="true" className="editorial-icon" />
                </div>

                {/* Indikator Angka Besar */}
                <span className={`text-4xl font-black opacity-10 select-none ${
                  item.warna === "orange" ? "text-[#3D6045]" : "text-[#0D3039]"
                }`}>
                  {item.no}
                </span>
              </div>

              <h3 className="relative z-10 font-extrabold text-[#0D3039] text-lg mb-3">{item.judul}</h3>
              <p className="relative z-10 text-gray-500 leading-relaxed text-sm font-medium">{item.deskripsi}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
