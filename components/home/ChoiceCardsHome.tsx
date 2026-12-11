import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

const stages = [
  { number: "01", title: "Open Recruitment", href: "/open-recruitment", description: "Belum mengikuti pendaftaran? Kenali organisasi, persyaratan, dan proses seleksi anggota baru.", action: "Lihat recruitment" },
  { number: "02", title: "Diklat TONGSIS", href: "/diklat", description: "Sudah lolos seleksi? Temukan jadwal, perlengkapan, dan panduan pembinaan anggota baru.", action: "Lihat panduan diklat" },
];

export default function ChoiceCardsHome({ tahunPelaksanaan }: { tahunPelaksanaan: string }) {
  return (
    <div className="journey-choices">
      <p className="journey-eyebrow">Perjalanan anggota baru · {tahunPelaksanaan}</p>
      <h2>Kamu berada di tahap mana?</h2>
      <div className="journey-card-grid">
        {stages.map(stage => <Link key={stage.href} href={stage.href} className="journey-card">
          <Image src={`/illustrations/${stage.number === "01" ? "oprec" : "diklat"}.svg`} alt="" width={500} height={420} className="choice-art" />
          <span className="journey-card-number">{stage.number} / 02</span>
          <h3>{stage.title}</h3><p>{stage.description}</p>
          <span className="journey-card-action">{stage.action} <span aria-hidden="true"><FiArrowUpRight aria-hidden="true" className="editorial-icon" /></span></span>
        </Link>)}
      </div>
    </div>
  );
}
