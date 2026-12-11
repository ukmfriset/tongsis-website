import JourneyHero from "@/components/JourneyHero";

export default function HeroHome({ tahunPelaksanaan }: { tahunPelaksanaan: string }) {
  return <JourneyHero eyebrow="UKM-F RISET FISIB UTM · Selamat datang" title={`TONGSIS ${tahunPelaksanaan}`} description="Mulai perjalanan risetmu bersama UKM-F RISET FISIB UTM." primary={{href:"#pilih",label:"Pilih tahapmu"}} secondary={{href:"/open-recruitment",label:"Kenali recruitment"}} step="01—02" />;
}
