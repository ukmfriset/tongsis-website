"use client";

export default function WhyJoinDiklat() {
  const reasons = [
    {
      no: "01",
      warna: "orange",
      judul: "Gerbang Menjadi Anggota UKM-F Riset",
      deskripsi: "TONGSIS merupakan bagian dari proses yang perlu diikuti untuk menjadi anggota resmi UKM-F Riset FISIB UTM.",
    },
    {
      no: "02",
      warna: "brown",
      judul: "Pembelajaran Yang Terstruktur",
      deskripsi: "Materi yang diberikan dirancang untuk membantu peserta memahami dasar-dasar riset, organisasi, dan nilai-nilai yang dijunjung UKM-F Riset.",
    },
    {
      no: "03",
      warna: "orange",
      judul: "Mengenal Organisasi Lebih Dekat",
      deskripsi: "Peserta akan berinteraksi langsung dengan pengurus, anggota aktif, serta sesama anggota baru dalam berbagai kegiatan.",
    },
    {
      no: "04",
      warna: "brown",
      judul: "Pengalaman Yang Berkesan",
      deskripsi: "Berbagai aktivitas selama TONGSIS dirancang untuk membangun kerja sama, kepercayaan diri, dan pengalaman yang akan terus dikenang.",
    },
  ];

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">

        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Alasan Ikut
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Mengapa TONGSIS Penting?
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Lebih Dari Sekadar Tahapan Keanggotaan
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reasons.map((item) => (
            <div
              key={item.no}
              className={`editorial-info-card group relative overflow-hidden bg-white rounded-[2rem] p-8 border transition-all duration-300 hover:-translate-y-1
                ${item.warna === "orange"
                  ? "border-gray-100 hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                  : "border-gray-100 hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                }`}
            >
              {/* Overlay Transparan saat Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${item.warna === "orange" ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

              {/* Indikator Angka Besar (Gaya Transparan Tipis) */}
              <span className={`text-4xl font-black select-none transition-colors duration-300 block
                ${item.warna === "orange"
                  ? "text-[#3D6045]/15 group-hover:text-[#3D6045]"
                  : "text-[#0D3039]/15 group-hover:text-[#0D3039]"
                }`}
              >
                {item.no}
              </span>

              <h3 className="mt-4 font-extrabold text-[#0D3039] text-lg mb-3 relative z-10">{item.judul}</h3>
              <p className="text-sm text-gray-500 leading-relaxed font-medium relative z-10">{item.deskripsi}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
