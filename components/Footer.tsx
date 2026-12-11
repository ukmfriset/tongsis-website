
import type { SharedOrganization } from "@/lib/riset-shared.mjs";
import Image from "next/image";
import {
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socialLinks = [
  { label: "Instagram", icon: FaInstagram, key: "instagram" },
  { label: "X", icon: FaXTwitter, key: "x" },
  { label: "TikTok", icon: FaTiktok, key: "tiktok" },
  { label: "YouTube", icon: FaYoutube, key: "youtube" },
  { label: "Facebook", icon: FaFacebook, key: "facebook" },
  { label: "LinkedIn", icon: FaLinkedin, key: "linkedin" },
] as const;

export default function Footer({ tahunPelaksanaan, organization }: { tahunPelaksanaan: string; organization: SharedOrganization | null }) {
  return (
    <footer className="relative border-t border-white/20 bg-[#0D3039] px-6 pt-12 pb-8 overflow-hidden">
      
      {/* Background Decorative Blobs (Orange FISIB & Cokelat Emas Riset) */}
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-[#3D6045]/5 blur-[100px]"></div>
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#0D3039]/5 blur-[100px]"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-3 border-b border-white/20 pb-10">
          
          {/* Section 1: Logo & Branding */}
          <div>
            <div className="mb-6">
              <Image
                src="/riset-logo-white.png"
                alt="Logo UKM-F RISET"
                width={1012}
                height={266}
                style={{ width: "200px", height: "auto" }}
                className="object-contain"
              />
            </div>
            {/* REVISI DINAMIS: Menggunakan variabel tahunPelaksanaan dari Sanity */}
            <h3 className="text-xl font-extrabold text-white">TONGSIS {tahunPelaksanaan}</h3>
            <p className="mt-4 text-sm leading-relaxed text-[#E5DAD1] max-w-xs font-medium">
              Training of Good Skill of People to Imagination and Smarter — 
              {organization?.name || "UKM-F RISET FISIB UTM"}.
            </p>
          </div>

          {/* Section 2: Contact & Secretariat */}
          <div>
            <h3 className="font-extrabold text-white mb-4 text-sm uppercase tracking-wider">Info & Kontak</h3>
            <div className="space-y-3 text-sm text-[#F3E9DE] font-medium">
              {organization?.whatsapp && <p>WhatsApp: <a className="text-[#E5AD42]" href={`https://wa.me/${organization.whatsapp}`}>+{organization.whatsapp}</a></p>}
              {organization?.email && <p>Email: <a className="text-[#E5AD42]" href={`mailto:${organization.email}`}>{organization.email}</a></p>}
              {organization?.address && <p className="pt-2 italic text-[#E5DAD1] font-normal whitespace-pre-line">{organization.address}</p>}
              <a href="https://ukmfriset.or.id/kontak" className="text-[#E5AD42] underline">Kontak resmi RISET</a>
            </div>
          </div>

          {/* Section 3: Social Media */}
          <div>
            <h3 className="font-extrabold text-white mb-4 text-sm uppercase tracking-wider">Ikuti Kami</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, key, label }) => {
                const href = organization?.profiles[key];
                if (!href) return null;
                return (
                <a
                  key={key}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F2F2F2] text-[#0D3039] hover:bg-[#3D6045] hover:text-white hover:shadow-lg hover:shadow-[#3D6045]/20 transition-all text-lg"
                >
                  <Icon aria-hidden="true" />
                </a>
              ); })}
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-8 text-center">
          <p className="text-xs font-bold text-[#E5DAD1] uppercase tracking-wider">
            {/* REVISI DINAMIS: Tahun dinamis diselaraskan ke dalam teks copyright */}
            TONGSIS © {tahunPelaksanaan} All Rights Reserved • Departemen Informasi dan Komunikasi • UKM-F Riset FISIB UTM
          </p>
        </div>
      </div>
    </footer>
  );
}