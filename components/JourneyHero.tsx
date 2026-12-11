import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

type Props = { eyebrow: string; title: string; description: string; primary: { href: string; label: string }; secondary: { href: string; label: string }; step: string; };

export default function JourneyHero({ eyebrow, title, description, primary, secondary, step }: Props) {
  const external = /^https?:\/\//.test(primary.href);
  return (
    <section className="journey-hero">
      <div className="journey-grid">
        <div className="journey-copy">
          <p className="journey-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="journey-description">{description}</p>
          <div className="journey-actions">
            <Link className="journey-primary" href={primary.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{primary.label} <span aria-hidden="true"><FiArrowUpRight aria-hidden="true" className="editorial-icon" /></span></Link>
            <Link className="journey-secondary" href={secondary.href}>{secondary.label} <span aria-hidden="true"><FiArrowDown aria-hidden="true" className="editorial-icon" /></span></Link>
          </div>
        </div>
        <div className="journey-visual">
          <div className="journey-orbit" aria-hidden="true"><i/><i/><i/></div>
          <Image src={`/illustrations/${step === "01" ? "oprec" : step === "02" ? "diklat" : "home"}.svg`} alt="" width={500} height={420} className="journey-art" loading="eager" fetchPriority="high" sizes="(min-width: 900px) 50vw, 90vw" />
          <div className="journey-track" aria-hidden="true"><span/><span/><span/></div>
        </div>
      </div>
    </section>
  );
}
