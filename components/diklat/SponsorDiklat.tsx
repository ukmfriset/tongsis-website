"use client";

import { useState, useEffect } from "react";
import { client } from "../../src/sanity/client"; // Jalur relatif andalanmu
import { createImageUrlBuilder } from "@sanity/image-url";

// Solusi aman: menanam builder image url mandiri langsung di dalam komponen
const builder = createImageUrlBuilder(client);
function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source);
}

interface SponsorItem {
  nama: string;
  logo?: Parameters<typeof builder.image>[0];
  linkKerjasama?: string;
}

// Data fallback bawaan asli kamu kalau data Sanity masih kosong
const defaultSponsors: SponsorItem[] = [
  { nama: "Sponsor 1" },
  { nama: "Sponsor 2" },
  { nama: "Sponsor 3" },
  { nama: "Sponsor 4" },
];

export default function SponsorDiklat() {
  const [sponsors, setSponsors] = useState<SponsorItem[]>(defaultSponsors);

  // Ambil data logo & nama sponsor dari Sanity
  useEffect(() => {
    async function fetchSponsors() {
      try {
        const query = `*[_type == "sponsordiklat"]{ nama, logo, linkKerjasama }`;
        const data = await client.fetch(query);

        if (data && data.length > 0) {
          setSponsors(data);
        }
      } catch (error) {
        console.error("Gagal memuat data sponsor diklat dari Sanity:", error);
      }
    }
    fetchSponsors();
  }, []);

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">

        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Didukung Oleh
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Mitra TONGSIS
          </h2>
          <p className="mt-6 text-gray-600 max-w-xl mx-auto text-lg leading-relaxed font-medium">
            Terima kasih kepada seluruh mitra yang mendukung pelaksanaan TONGSIS.
          </p>
        </div>

        {/* Sponsor Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {sponsors.map((item, index) => {
            // Logika pembagian aksen selang-seling warna tim berdasarkan urutan list
            const isOrange = index % 2 === 0;
            const Wrapper = item.linkKerjasama ? "a" : "div";

            return (
              <Wrapper
                key={index}
                href={item.linkKerjasama || undefined}
                target={item.linkKerjasama ? "_blank" : undefined}
                rel={item.linkKerjasama ? "noopener noreferrer" : undefined}
                className={`editorial-sponsor-card group relative overflow-hidden bg-white rounded-[2rem] border-2 border-dashed border-gray-200 p-6 flex items-center justify-center min-h-[7rem] transition-all duration-300 hover:-translate-y-1 cursor-pointer
                  ${isOrange
                    ? "hover:border-[#3D6045]/40 hover:shadow-[0_15px_35px_-10px_rgba(13,48,57,0.08)]"
                    : "hover:border-[#0D3039]/40 hover:shadow-[0_15px_35px_-10px_rgba(13,48,57,0.08)]"
                  }`}
              >
                {/* Overlay Transparan saat Hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${isOrange ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

                {/* LOGIKA MERENDER LOGO ATAU TEKS */}
                {item.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- Sponsor logos retain their intrinsic aspect ratio until dimensions are available.
                  <img
                    src={urlFor(item.logo).url()}
                    alt={item.nama}
                    loading="lazy"
                    className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 relative z-10 filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100"
                  />
                ) : (
                  <p className={`text-xs font-extrabold uppercase tracking-widest text-gray-300 transition-colors duration-300 relative z-10 text-center
                    ${isOrange ? "group-hover:text-[#3D6045]" : "group-hover:text-[#0D3039]"}`}
                  >
                    Logo {item.nama}
                  </p>
                )}
              </Wrapper>
            );
          })}
        </div>

        {/* CTA Section / Tautan Kerjasama */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Tertarik menjadi mitra TONGSIS?{" "}
            <a
              href="#"
              className="ml-1 font-extrabold text-[#3D6045] hover:text-[#0D3039] underline transition-colors"
            >
              Hubungi panitia untuk informasi kerja sama.
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
