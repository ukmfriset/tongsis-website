"use client";

import { FiCheck, FiClock, FiCreditCard, FiInfo, FiMapPin } from "react-icons/fi";


import { useState, useEffect } from "react";
import { client } from "../../src/sanity/client"; // Jalur relatif andalanmu

interface InfoItem {
  icon: string;
  judul: string;
  warna: "orange" | "brown";
  items: string[];
}

// Data default bawaan asli kamu (Sistem Fallback)
const defaultInfo: InfoItem[] = [
  {
    icon: "💰",
    judul: "Pembayaran",
    warna: "orange",
    items: [
      "Biaya pendaftaran: Rp XX.XXX",
      "Pembayaran melalui rekening panitia",
      "Konfirmasi via WhatsApp",
      "Batas bayar: Akan Diumumkan",
    ],
  },
  {
    icon: "🕐",
    judul: "Waktu",
    warna: "brown",
    items: [
      "Pra Diklat: Akan Diumumkan",
      "Diklat Utama: Akan Diumumkan",
      "Pelantikan: Akan Diumumkan",
      "Durasi: 3 hari 2 malam",
    ],
  },
  {
    icon: "📍",
    judul: "Tempat",
    warna: "orange",
    items: [
      "Lokasi: TBA (akan diumumkan)",
      "Area: Sekitar Bangkalan, Madura",
      "Transportasi: Mandiri",
      "Update info via panitia",
    ],
  },
];

export default function InfoDiklat() {
  const [info, setInfo] = useState<InfoItem[]>(defaultInfo);

  // Ambil rincian info pelaksanaan dari Sanity secara real-time
  useEffect(() => {
    async function fetchInfoDiklat() {
      try {
        const query = `*[_type == "infodiklat"]{ icon, judul, warna, items }`;
        const data = await client.fetch(query);

        if (data && data.length > 0) {
          setInfo(data);
        }
      } catch (error) {
        console.error("Gagal memuat data informasi pelaksanaan dari Sanity:", error);
      }
    }
    fetchInfoDiklat();
  }, []);

  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">

        {/* Section Header */}
        <div className="editorial-section-heading text-center mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">
            Info Penting
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">
            Informasi Pelaksanaan
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Pembayaran, Waktu, dan Lokasi
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {info.map((item) => {
            const isOrange = item.warna === "orange";
            const key = `${item.judul} ${item.icon}`.toLowerCase();
            const Icon = /bayar|biaya|harga|💰/.test(key) ? FiCreditCard : /waktu|jam|tanggal|🕐/.test(key) ? FiClock : /lokasi|tempat|📍/.test(key) ? FiMapPin : FiInfo;

            return (
              <div
                key={item.judul}
                className={`editorial-info-card group relative overflow-hidden bg-white rounded-[2rem] border p-8 transition-all duration-300 hover:-translate-y-1
                  ${isOrange
                    ? "border-gray-100 hover:border-[#3D6045]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                    : "border-gray-100 hover:border-[#0D3039]/30 hover:shadow-[0_20px_50px_-15px_rgba(13,48,57,0.12)]"
                  }`}
              >
                {/* Overlay Transparan saat Hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-[0.015] transition-opacity duration-300 ${isOrange ? "bg-[#3D6045]" : "bg-[#0D3039]"}`}></div>

                {/* Header Kartu: Ikon & Judul */}
                <div className="relative z-10 flex items-center gap-4 mb-8">
                  <div className={`w-12 h-12 rounded-2xl border-2 bg-transparent flex items-center justify-center text-2xl transition-all duration-300
                    ${isOrange
                      ? "border-[#3D6045]/20 text-[#3D6045] group-hover:border-[#3D6045] group-hover:bg-[#3D6045]/5"
                      : "border-[#0D3039]/20 text-[#0D3039] group-hover:border-[#0D3039] group-hover:bg-[#0D3039]/5"
                    }`}
                  >
                    <Icon aria-hidden="true" className="editorial-icon" />
                  </div>
                  <h3 className="font-extrabold text-[#0D3039] text-lg">{item.judul}</h3>
                </div>

                {/* Daftar Item Info */}
                <div className="relative z-10 flex flex-col gap-4">
                  {item.items && item.items.map((text, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className={`mt-1.5 text-[10px] transition-colors duration-300
                        ${isOrange ? "text-[#3D6045]" : "text-[#0D3039]"}`}
                      >
                        <FiCheck aria-hidden="true" className="editorial-icon" />
                      </span>
                      <p className="text-sm text-gray-500 leading-relaxed font-semibold">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
