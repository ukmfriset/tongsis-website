import { FiArrowRight, FiBookOpen, FiEdit3, FiFileText, FiPenTool } from "react-icons/fi";
import type { SharedWork } from "@/lib/riset-shared.mjs";

const icons = { artikel: FiFileText, essay: FiEdit3, cerpen: FiBookOpen, puisi: FiPenTool };

export default function WorksOprec({ works }: { works: SharedWork[] | null }) {
  return (
    <section className="py-16 md:py-20 px-4 bg-[#F3E9DE]">
      <div className="mx-auto max-w-5xl">
        <div className="editorial-section-heading text-center mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-[#3D6045] uppercase">Hasil Karya</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-[#0D3039] tracking-tight">Karya terbaru anggota RISET</h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">Baca karya yang dipublikasikan di website resmi UKM-F RISET.</p>
        </div>
        {!works?.length ? <p className="text-center text-[#3D6045]">{works === null ? "Karya sedang tidak tersedia. Silakan kunjungi website utama RISET." : "Belum ada karya yang dipublikasikan."}</p> : null}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(works ?? []).map(item => {
            const Icon = icons[item.kind as keyof typeof icons] || FiFileText;
            return <a key={item.href} href={item.href} className="editorial-info-card flex flex-col gap-4 rounded-3xl border p-6 focus-visible:outline-2 focus-visible:outline-[#3D6045]">
              <span className="flex items-center gap-2 text-sm font-semibold text-[#3D6045]"><Icon aria-hidden="true" className="editorial-icon" />{item.category}</span>
              <h3 className="text-lg font-bold text-[#0D3039]">{item.title}</h3>
              {item.author && <p className="text-sm text-[#425956]">{item.author}</p>}
              {item.excerpt && <p className="text-sm text-[#425956] line-clamp-3">{item.excerpt}</p>}
              <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-[#3D6045]">Baca karya <FiArrowRight aria-hidden="true" /></span>
            </a>;
          })}
        </div>
        <div className="mt-10 text-center"><a href="https://ukmfriset.or.id/karya" className="inline-flex items-center gap-2 rounded-full bg-[#3D6045] px-8 py-4 text-sm font-bold text-white hover:bg-[#294735]">Lihat Semua Karya <FiArrowRight aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
