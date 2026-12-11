"use client";

import { FiCamera } from "react-icons/fi";


import { useState, useEffect } from "react";
import { client } from "../../src/sanity/client"; // Jalur relatif andalanmu
import Image from "next/image";
import { createImageUrlBuilder } from "@sanity/image-url"; // Library builder bawaan dari node_modules

// Solusi Mutlak: Membuat fungsi urlFor mandiri di dalam komponen agar anti-eror linting/path
const builder = createImageUrlBuilder(client);
function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source);
}

interface GalleryItem {
  label: string;
  aksen: "orange" | "brown";
  gambar?: Parameters<typeof builder.image>[0]; // Referensi gambar dari Sanity cloud
  warna?: string; // Fallback gradasi lokal
}

// Data default bawaan asli kamu (Akan muncul selama database Sanity kosong)
const defaultPhotos: GalleryItem[] = [
  { label: "Pembukaan TONGSIS", warna: "from-[#3D6045]/10 to-[#3D6045]/5", aksen: "orange" },
  { label: "Sesi Materi", warna: "from-[#0D3039]/10 to-[#0D3039]/5", aksen: "brown" },
  { label: "Outbound", warna: "from-[#3D6045]/10 to-[#0D3039]/5", aksen: "orange" },
  { label: "Games & Ice Breaking", warna: "from-[#0D3039]/10 to-[#3D6045]/5", aksen: "brown" },
  { label: "Malam Keakraban", warna: "from-[#3D6045]/10 to-[#3D6045]/5", aksen: "orange" },
  { label: "Pelantikan Anggota", warna: "from-[#0D3039]/10 to-[#0D3039]/5", aksen: "brown" },
];

export default function GalleryDiklat() {
  const [photos, setPhotos] = useState<GalleryItem[]>(defaultPhotos);

  // Mengambil data dari Sanity secara dinamis
  useEffect(() => {
    async function fetchGallery() {
      try {
        const query = `*[_type == "gallerydiklat"]{ label, aksen, gambar }`;
        const data = await client.fetch(query);
        if (data && data.length > 0) {
          setPhotos(data);
        }
      } catch (error) {
        console.error("Gagal memuat data dokumentasi diklat dari Sanity:", error);
      }
    }
    fetchGallery();
  }, []);

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">

        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Dokumentasi
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Sekilas Kegiatan TONGSIS
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Berbagai momen pembelajaran, kebersamaan, dan pengembangan diri yang menjadi bagian dari perjalanan peserta TONGSIS.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((item, index) => {
            // Tentukan gradasi warna default berdasarkan pilihan aksen kartu
            const fallbackGradient = item.warna
              ? item.warna
              : item.aksen === "orange"
                ? "from-[#3D6045]/10 to-[#3D6045]/5"
                : "from-[#0D3039]/10 to-[#0D3039]/5";

            return (
              <div
                key={index}
                className={`editorial-gallery-card group relative aspect-[4/3] rounded-[2rem] bg-white border border-gray-100 overflow-hidden cursor-pointer shadow-sm transition-all duration-500 hover:-translate-y-2
                  ${item.aksen === "orange"
                    ? "hover:border-[#3D6045]/30 hover:shadow-[0_20px_40px_-15px_rgba(13,48,57,0.12)]"
                    : "hover:border-[#0D3039]/30 hover:shadow-[0_20px_40px_-15px_rgba(13,48,57,0.12)]"
                  }`}
              >
                {/* JIKA FOTO DI UPLOAD, MUNCULKAN GAMBARNYA. JIKA BELUM, MUNCULKAN GRADASI ESTETIK */}
                {item.gambar ? (
                  <Image
                    fill
                    sizes="(max-width: 767px) 50vw, (max-width: 1024px) 33vw, 320px"
                    src={urlFor(item.gambar).url()}
                    alt={item.label}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${fallbackGradient} transition-transform duration-700 group-hover:scale-110`}></div>
                )}

                {/* Gradient Overlay Gelap Arang untuk Keterbacaan Label */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/20 to-transparent opacity-80 transition-opacity group-hover:opacity-70 z-10"></div>

                {/* Icon Kamera Minimalis */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className={`w-14 h-14 rounded-full border-2 bg-transparent flex items-center justify-center text-xl transition-all duration-500 group-hover:scale-110
                    ${item.aksen === "orange"
                      ? "border-[#3D6045]/20 group-hover:border-[#3D6045] group-hover:bg-white/50"
                      : "border-[#0D3039]/20 group-hover:border-[#0D3039] group-hover:bg-white/50"
                    }`}
                  >
                    <span className="opacity-40 group-hover:opacity-100 transition-opacity"><FiCamera aria-hidden="true" className="editorial-icon" /></span>
                  </div>
                </div>

                {/* Label Judul Foto */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-sm font-extrabold text-white tracking-wide block">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-gray-400 mt-12 font-bold uppercase tracking-wider">
          *Foto akan diupdate setelah pelaksanaan TONGSIS selesai
        </p>

      </div>
    </section>
  );
}
