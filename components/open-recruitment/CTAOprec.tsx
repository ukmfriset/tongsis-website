"use client";

import { FiArrowRight } from "react-icons/fi";


import { registrationUrl } from "@/lib/site-settings.mjs";

import { useState, useEffect } from "react";
import Link from "next/link";
import { client } from "../../src/sanity/client"; // Jalur relatif akurat andalanmu

interface ContactPerson {
  nama: string;
  nomor: string;
  link: string;
  warna: "orange" | "brown";
}

// Data default bawaan asli kamu (Sistem Fallback)
const defaultCP: ContactPerson[] = [
  { nama: "Dinda", nomor: "0857-3019-7634", link: "https://wa.me/6285730197634", warna: "orange" },
  { nama: "Roicha", nomor: "0882-0091-0179", link: "https://wa.me/6288200910179", warna: "brown" },
];

export default function CTAOprec() {
  const [linkDaftar, setLinkDaftar] = useState<string>("#");
  const [contactPersons, setContactPersons] = useState<ContactPerson[]>(defaultCP);

  // Ambil data dari siteSettings (untuk Link) dan ctaoprec (untuk CP) secara paralel
  useEffect(() => {
    async function fetchCTAData() {
      try {
        // Query paralel: mengambil linkOprec dari siteSettings, dan CP dari ctaoprec
        const query = `{
          "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{ linkOprec },
          "cta": *[_type == "ctaoprec"][0]{ contactPersons }
        }`;

        const data = await client.fetch(query);

        if (data) {
          // Sinkronisasi link daftar mengikuti pusat kendali navbar/hero global
          setLinkDaftar(registrationUrl(data.settings?.linkOprec) || "#");

          // Sinkronisasi data CP dari dokumen ctaoprec
          if (data.cta?.contactPersons && data.cta.contactPersons.length > 0) {
            setContactPersons(data.cta.contactPersons);
          }
        }
      } catch (error) {
        console.error("Gagal mengambil data CTA dari Sanity:", error);
      }
    }
    fetchCTAData();
  }, []);

  const isExternalCta = linkDaftar.startsWith("http");

  return (
    <section className="editorial-program-cta py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-3xl">
        {/* CTA Block - Gradasi Orange FISIB ke Cokelat Emas Riset */}
        <div className="rounded-[2rem] bg-gradient-to-br from-[#3D6045] to-[#294735] p-12 text-center shadow-xl shadow-[#3D6045]/15 mb-10">
          <h2 className="text-4xl font-extrabold text-white leading-tight tracking-tight">
            Siap Menjadi Bagian Dari UKM-F Riset?
          </h2>
          <p className="mt-6 text-white/90 max-w-lg mx-auto text-lg leading-relaxed font-medium">
            Mulailah dengan satu langkah sederhana hari ini. Kesempatan untuk belajar, berkarya, dan berkembang bisa dimulai dari sini.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            {linkDaftar !== "#" ? (
            <Link
              href={linkDaftar}
              target={isExternalCta ? "_blank" : undefined}
              rel={isExternalCta ? "noopener noreferrer" : undefined}
              className="rounded-full bg-white px-6 py-4 text-sm font-extrabold text-[#3D6045] transition-all hover:scale-105 hover:shadow-lg hover:shadow-black/10"
            >
              Daftar Sekarang <FiArrowRight aria-hidden="true" className="editorial-icon" />
            </Link>
            ) : (
              <span aria-disabled="true" className="rounded-full bg-white/80 px-6 py-4 text-sm font-bold text-gray-700">Pendaftaran belum tersedia</span>
            )}
            <a
              href="https://www.ukmfriset.or.id"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-6 py-4 text-sm font-extrabold text-white transition-all hover:bg-white/10"
            >
              Kunjungi Website UKM-F Riset <FiArrowRight aria-hidden="true" className="editorial-icon" />
            </a>
          </div>
        </div>

        {/* Contact Person Box - Gaya Minimalis Outline-Only */}
        <div className="editorial-contact bg-white rounded-[2rem] border border-gray-100 p-8 shadow-sm text-center">
          <p className="text-gray-500 text-xs font-bold mb-6 uppercase tracking-widest">Ada Pertanyaan? Hubungi narahubung resmi kami:</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {contactPersons.map((cp, idx) => (
              <a
                key={idx}
                href={cp.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col items-center gap-1 p-4 rounded-2xl border border-gray-100 bg-transparent transition-all min-w-[12rem]
                  ${cp.warna === "orange"
                    ? "hover:border-[#3D6045] hover:bg-[#3D6045]/5"
                    : "hover:border-[#0D3039] hover:bg-[#0D3039]/5"
                  }`}
              >
                <span className="font-extrabold text-[#0D3039] transition-colors">{cp.nama}</span>
                <span className={`text-xs text-gray-500 font-bold transition-colors
                  ${cp.warna === "orange" ? "group-hover:text-[#3D6045]" : "group-hover:text-[#0D3039]"}`}
                >
                  {cp.nomor}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
