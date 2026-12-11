import { FiRefreshCw, FiTarget, FiUsers, FiPenTool } from "react-icons/fi";

const values = [
  { letter: "A", title: "Adaptif", Icon: FiRefreshCw, text: "Mampu mengikuti perubahan dan terus berkembang menghadapi tantangan baru." },
  { letter: "D", title: "Dedikatif", Icon: FiTarget, text: "Berkomitmen dalam proses dan bertanggung jawab terhadap setiap langkah yang dijalani." },
  { letter: "I", title: "Inklusif", Icon: FiUsers, text: "Membuka ruang bagi setiap ide, pendapat, dan latar belakang untuk berkembang bersama." },
  { letter: "K", title: "Kreatif", Icon: FiPenTool, text: "Mengubah rasa ingin tahu menjadi ide, dan ide menjadi karya nyata." },
];

export default function AboutOprec() {
  return (
    <section id="tentang" className="py-16 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">
        <div className="editorial-intro-panel">
          <p className="journey-eyebrow">Kenalan dulu</p>
          <h2>Sebenarnya UKM-F RISET itu apa?</h2>
          <p>UKM-F RISET FISIB UTM adalah ruang belajar penelitian, penulisan, dan pengembangan ide. Kamu tidak harus sudah jago riset untuk bergabung. Mulai dari dasar, bertukar gagasan, dan tumbuh bersama.</p>
        </div>
        <div className="editorial-value-heading">
          <p className="journey-eyebrow">Nilai-nilai inti</p>
          <h3>Bertumbuh dengan prinsip #ADIK</h3>
          <p>Empat nilai yang kita bawa dalam setiap proses.</p>
        </div>
        <div className="editorial-adik-grid">
          {values.map(({ letter, title, Icon, text }) => (
            <article key={letter} className="adik-card">
              <div className="adik-card-top"><Icon aria-hidden="true" /><span aria-hidden="true">{letter}</span></div>
              <h4>{title}</h4><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
