"use client";

import { FiArrowLeft, FiArrowRight } from "react-icons/fi";


import { useState, useEffect } from "react";
// Impor fungsi client bawaan proyek kamu
import { client } from "../../src/sanity/client";

interface TestiItem {
  nama: string;
  prodi: string;
  quote: string;
}

// 1. Data default ditaruh di luar sebagai 'Fallback' jika Sanity kosong
const defaultTestimoni: TestiItem[] = [
  { nama: "Alumni A", prodi: "Ilmu Komunikasi • 2021", quote: "TONGSIS itu bukan cuma diklat biasa. Di sinilah aku pertama kali ngerasain arti kekeluargaan yang sesungguhnya di kampus." },
  { nama: "Alumni B", prodi: "Sosiologi • 2022", quote: "Capek? Iya. Seru? Banget! TONGSIS bikin aku kenal orang-orang luar biasa yang sampai sekarang masih jadi sahabat terbaik." },
  { nama: "Alumni C", prodi: "Psikologi • 2023", quote: "Tiga hari yang mengubah cara pandangku tentang organisasi and pertemanan. Highly recommended untuk semua calon anggota baru!" },
  { nama: "Alumni D", prodi: "Hukum • 2022", quote: "Pengalaman yang sangat berharga. Saya belajar banyak tentang riset dan bagaimana bekerja dalam tim yang suportif." },
  { nama: "Alumni E", prodi: "Ekonomi • 2023", quote: "TONGSIS membuka wawasan saya tentang pentingnya penalaran dan riset di dunia akademik. Wajib diikuti!" },
  { nama: "Alumni F", prodi: "Sastra • 2021", quote: "Organisasi yang hangat dan inspiratif. Saya merasa menemukan rumah kedua di sini. Teruslah berkarya untuk RISET!" },
];

export default function TestimonialDiklat() {
  const [active, setActive] = useState(0);
  // 2. State utama menampung data array testimoni
  const [testimoni, setTestimoni] = useState<TestiItem[]>(defaultTestimoni);

  // 3. BAGIAN UTAMA: Mengambil data khusus dari tipe 'testimonialdiklat' di Sanity
  useEffect(() => {
    async function fetchTestimonials() {
      try {
        const query = `*[_type == "testimonialdiklat"]{ nama, prodi, quote }`;
        const data = await client.fetch(query);
        if (data && data.length > 0) {
          setTestimoni(data);
        }
      } catch (error) {
        console.error("Gagal memuat data testimoni diklat dari Sanity:", error);
      }
    }
    fetchTestimonials();
  }, []);

  // Logika navigasi carousel dinamis
  const prev = () => setActive((prev) => (prev - 3 < 0 ? Math.max(0, testimoni.length - 3) : prev - 3));
  const next = () => setActive((prev) => (prev + 3 >= testimoni.length ? 0 : prev + 3));

  // Menghitung jumlah titik navigasi buletan di bawah
  const totalDots = Math.ceil(testimoni.length / 3);

  return (
    <section className="editorial-testimonials py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Kata Mereka
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Cerita Dari Alumni TONGSIS
          </h2>
        </div>

        {/* Carousel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {[0, 1, 2].map((offset) => {
            const index = (active + offset) % testimoni.length;
            const item = testimoni[index];
            if (!item) return null; // Mencegah eror bila data kurang dari 3 item

            // Membuat inisial huruf nama depan-belakang secara aman
            const initials = item.nama
              ? item.nama.split(" ").map((w) => w[0]).slice(0, 2).join("")
              : "AN";

            const isOrange = index % 2 === 0;

            return (
              <div
                key={`${item.nama}-${offset}`}
                className={`editorial-quote-card group relative overflow-hidden bg-white rounded-[2rem] p-8 border border-gray-100 flex flex-col justify-between transition-all duration-500 hover:-translate-y-2
                  ${isOrange
                    ? "hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                    : "hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                  }`}
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${isOrange ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className={`w-16 h-16 rounded-2xl border-2 bg-transparent flex items-center justify-center font-black text-xl transition-all duration-300 mx-auto mb-6
                      ${isOrange
                        ? "border-[#3D6045]/20 text-[#3D6045] group-hover:border-[#3D6045]"
                        : "border-[#0D3039]/20 text-[#0D3039] group-hover:border-[#0D3039]"
                      }`}
                    >
                      {initials}
                    </div>

                    <div className="text-center">
                      <span className="text-5xl text-gray-200 font-serif leading-none block h-5">&quot;</span>
                      <p className="mt-4 text-gray-600 text-sm leading-relaxed italic font-medium min-h-[9rem]">{item.quote}</p>
                    </div>
                  </div>

                  <div className="text-center mt-8 pt-6 border-t border-gray-100">
                    <p className="font-extrabold text-[#0D3039]">{item.nama}</p>
                    <p className="text-xs text-gray-500 mt-1 font-semibold">{item.prodi}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigasi / Tombol Kontrol (Hanya muncul jika jumlah data lebih dari 3) */}
        {testimoni.length > 3 && (
          <div className="flex items-center justify-center gap-6 mt-16">
            <button
              aria-label="Testimoni sebelumnya" onClick={prev}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#3D6045] hover:text-[#3D6045] hover:bg-[#3D6045]/5 transition-all font-bold"
            >
              <FiArrowLeft aria-hidden="true" className="editorial-icon" />
            </button>

            {/* Indikator Titik Paginasi Dinamis */}
            <div className="flex gap-2">
              {Array.from({ length: totalDots }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i * 3)}
                  className={`h-2 rounded-full transition-all duration-300 ${Math.floor(active / 3) === i ? "w-8 bg-[#3D6045]" : "w-2 bg-gray-300"}`}
                />
              ))}
            </div>

            <button
              aria-label="Testimoni berikutnya" onClick={next}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#3D6045] hover:text-[#3D6045] hover:bg-[#3D6045]/5 transition-all font-bold"
            >
              <FiArrowRight aria-hidden="true" className="editorial-icon" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
