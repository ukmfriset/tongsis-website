import Image from "next/image";
import { FiUsers, FiBookOpen, FiTrendingUp } from "react-icons/fi";

const highlights = [
  { Icon: FiUsers, text: "Pengenalan organisasi" },
  { Icon: FiBookOpen, text: "Dasar riset & kepenulisan" },
  { Icon: FiTrendingUp, text: "Pengembangan diri" },
];

export default function WhatIsDiklat() {
  return (
    <section id="tongsis" className="py-16 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl editorial-diklat-intro">
        <div className="editorial-about-art"><Image src="/illustrations/training.svg" alt="" width={500} height={420} /></div>
        <div>
          <p className="journey-eyebrow">Tentang Diklat</p>
          <h2>Apa itu TONGSIS?</h2>
          <p><strong>TONGSIS</strong> (<em>Training of Good Skill of People to Imagination and Smarter</em>) adalah program pendidikan dan pelatihan anggota baru UKM-F RISET FISIB UTM. Di sini kamu belajar, mengenal teman baru, dan memulai perjalanan bersama.</p>
          <ul className="editorial-training-highlights">
            {highlights.map(({ Icon, text }) => <li key={text}><Icon aria-hidden="true" />{text}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
