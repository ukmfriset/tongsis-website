"use client";

import { FiCheck } from "react-icons/fi";


import { useState, useEffect } from "react";
import { client } from "../../src/sanity/client"; // Jalur relatif akurat andalanmu

interface SyaratItem {
  judul: string;
  detail: string;
  warna: "orange" | "brown";
}

// Data default bawaan asli kamu (Sistem Fallback)
const defaultSyarat: SyaratItem[] = [
  {
    judul: "Mahasiswa Aktif FISIB UTM",
    detail: "Minimal semester 1 dan maksimal semester 5.",
    warna: "orange"
  },
  {
    judul: "Mengikuti Akun Instagram Resmi UKM-F Riset",
    detail: "Untuk mendapatkan informasi dan pengumuman terbaru.",
    warna: "brown"
  },
  {
    judul: "Mengisi Formulir Pendaftaran",
    detail: "Pastikan seluruh data yang diisi lengkap dan sesuai.",
    warna: "orange"
  },
];

export default function RequirementsOprec() {
  const [syarat, setSyarat] = useState<SyaratItem[]>(defaultSyarat);

  // Ambil data persyaratan dari Sanity
  useEffect(() => {
    async function fetchRequirements() {
      try {
        const query = `*[_type == "requirement"] | order(_createdAt asc) {
          judul,
          detail,
          warna
        }`;
        const data = await client.fetch(query);

        if (data && data.length > 0) {
          setSyarat(data);
        }
      } catch (error) {
        console.error("Gagal mengambil data persyaratan dari Sanity:", error);
      }
    }
    fetchRequirements();
  }, []);

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Persyaratan Pendaftaran
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Pastikan Kamu Memenuhi Persyaratan Berikut
          </h2>
        </div>

        {/* Grid fleksibel mengikuti jumlah data dari Sanity */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {syarat.map((item, i) => (
            <div
              key={i}
              className={`editorial-info-card group relative overflow-hidden bg-white rounded-[2rem] border border-gray-100 p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 cursor-default
                ${item.warna === "orange"
                  ? "hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                  : "hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                }`}
            >
              {/* Overlay Transparan saat Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${item.warna === "orange" ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

              {/* Icon Checkmark Minimalis (Outline-Only) */}
              <div className={`relative z-10 w-10 h-10 rounded-full border-2 bg-transparent flex items-center justify-center mb-6 transition-all duration-300
                ${item.warna === "orange"
                  ? "border-[#3D6045]/20 group-hover:border-[#3D6045] text-[#3D6045]"
                  : "border-[#0D3039]/20 group-hover:border-[#0D3039] text-[#0D3039]"
                }`}
              >
                <span className="font-extrabold text-sm"><FiCheck aria-hidden="true" className="editorial-icon" /></span>
              </div>

              <h3 className="relative z-10 font-extrabold text-lg text-[#0D3039] mb-2">{item.judul}</h3>
              <p className="relative z-10 text-sm text-gray-500 leading-relaxed font-medium">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
