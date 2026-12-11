import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
const values = [
  { art: "explore", title: "Eksplorasi", text: "Berani bertanya dan mengenal dunia riset." },
  { art: "connect", title: "Kolaborasi", text: "Belajar dan bertukar gagasan bersama teman." },
  { art: "create", title: "Inovasi", text: "Mengembangkan ide menjadi karya." },
];
export function EditorialIntro() {
  return <section className="editorial-intro"><p className="journey-eyebrow">Kenali kami</p><h2>Ruang untuk bertumbuh, belajar, dan menemukan.</h2><p>TONGSIS (Training of Good Skill of People to Imagination and Smarter) adalah awal perjalanan anggota baru UKM-F RISET FISIB UTM, ruang belajar riset, kepenulisan, dan pengembangan diri.</p><div className="editorial-values">{values.map(value => <article key={value.art}><div className="editorial-art"><Image src={`/illustrations/${value.art}.svg`} alt="" width={500} height={420}/></div><h3>{value.title}</h3><p>{value.text}</p></article>)}</div><p className="editorial-manifesto">Riset dimulai dari keberanian untuk bertanya dan belajar.</p></section>;
}
export function EditorialEnd() {
  return <section className="editorial-end"><div><p className="journey-eyebrow">Langkah berikutnya</p><h2>Siap memulai perjalananmu?</h2><p>Kenali informasi pendaftaran dan pembinaan anggota baru.</p></div><Link href="/open-recruitment">Lihat Open Recruitment <span aria-hidden="true"><FiArrowUpRight aria-hidden="true" className="editorial-icon" /></span></Link><Link href="/diklat">Lihat Diklat <span aria-hidden="true"><FiArrowUpRight aria-hidden="true" className="editorial-icon" /></span></Link></section>;
}
