# TONGSIS — Official Website

**Mulai perjalanan risetmu bersama UKM-F RISET.**

TONGSIS merupakan bagian dari proses penerimaan, pendidikan, dan pelatihan anggota baru UKM-F RISET FISIB Universitas Trunojoyo Madura.

Website ini dikembangkan sebagai pusat informasi Open Recruitment dan Diklat untuk memperkenalkan organisasi, mempermudah akses informasi pendaftaran, serta mendampingi perjalanan calon anggota dalam mengenal dunia riset dan organisasi.

[![Website](https://img.shields.io/badge/Website-TONGSIS-F27405)](https://tongsis.ukmfriset.or.id) ![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white) ![Sanity](https://img.shields.io/badge/Sanity-CMS-F03E2F?logo=sanity&logoColor=white) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

## Program Utama

| Program | Deskripsi |
| --- | --- |
| Open Recruitment | Tahap penerimaan anggota baru yang mencakup pengenalan organisasi, persyaratan, timeline, informasi pendaftaran, dan pengumuman. |
| Diklat TONGSIS | Tahap pendidikan dan pelatihan anggota baru yang mencakup informasi kegiatan, manfaat, jadwal, persiapan, dan dokumentasi. |

## Fitur Website

### Open Recruitment

- Pengenalan UKM-F RISET.
- Informasi manfaat bergabung dengan organisasi.
- Persyaratan calon anggota.
- Timeline penerimaan anggota baru.
- Informasi dan tautan pendaftaran.
- Pengumuman penerimaan anggota.
- Etalase karya dan prestasi anggota.
- Testimoni dan galeri dokumentasi.

### Diklat TONGSIS

- Pengenalan kegiatan pendidikan dan pelatihan.
- Informasi manfaat mengikuti Diklat.
- Timeline dan informasi pelaksanaan.
- Panduan dress code dan persiapan peserta.
- Informasi sponsor dan pendukung kegiatan.
- Testimoni dan galeri dokumentasi.
- Tautan pendaftaran kegiatan.

## Apa yang Menarik?

- **Editorial Journey Design** — desain yang menggambarkan perjalanan calon anggota, mulai dari mengenal organisasi hingga mengikuti pendidikan dan pelatihan.
- **Dynamic Theme System** — warna aksen, tipografi, dan tahun pelaksanaan dapat disesuaikan melalui Sanity CMS.
- **Dynamic Registration** — informasi dan tautan pendaftaran dapat diperbarui tanpa mengubah source code.
- **Shared Content API** — terintegrasi dengan website utama UKM-F RISET untuk menampilkan data publik organisasi, karya, dan prestasi secara terpusat.
- **Reusable Architecture** — struktur komponen modular yang dapat digunakan kembali untuk periode kepengurusan berikutnya.
- **Responsive Design** — tampilan yang menyesuaikan perangkat desktop, tablet, dan mobile.
- **SEO Terstruktur** — metadata dinamis, canonical URL, Open Graph, sitemap, robots.txt, dan JSON-LD.
- **Quality Assurance** — TypeScript, ESLint, automated testing, production build, dan dependency security audit.

## Teknologi

| Teknologi | Kegunaan |
| --- | --- |
| Next.js | Framework dan App Router |
| React | Komponen antarmuka |
| TypeScript | Type safety |
| Tailwind CSS | Styling dan responsive design |
| Sanity CMS | Pengelolaan konten dan pengaturan website |
| Noto Sans | Tipografi default website |
| React Icons | Ikon antarmuka |
| Node.js | JavaScript runtime |
| GitHub Actions | Continuous Integration |
| Dependabot | Pemantauan dan pembaruan dependency |
| Vercel | Hosting dan deployment |

## Ekosistem Digital UKM-F RISET

TONGSIS merupakan bagian dari ekosistem digital UKM-F RISET yang dikembangkan untuk mendukung publikasi, pelaksanaan kegiatan, dan regenerasi organisasi.

- [UKM-F RISET — Official Website](https://ukmfriset.or.id)
- [ORION — Official Event Website](https://orion.ukmfriset.or.id)
- [TONGSIS — Open Recruitment & Diklat](https://tongsis.ukmfriset.or.id)

Melalui Shared Content API, data publik dari website utama dapat digunakan kembali tanpa melakukan penginputan konten berulang pada CMS yang berbeda.

## Pengembangan Lokal

Gunakan Node.js dan npm sesuai versi yang ditentukan dalam konfigurasi project.

Instal dependency:

```bash
npm ci
```

Buat file `.env.local` dan sesuaikan konfigurasi Sanity:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-06-23
```

Jalankan development server:

```bash
npm run dev
```

Halaman pengembangan lokal:

- Website: http://localhost:3000
- Open Recruitment: http://localhost:3000/open-recruitment
- Diklat: http://localhost:3000/diklat
- Sanity Studio: http://localhost:3000/admin

Jangan menyertakan kredensial atau token rahasia dalam repository.

## Quality Assurance

```bash
npm run check
npm audit --audit-level=moderate
```

Pengembangan dilakukan melalui feature branch dan Pull Request dengan pemeriksaan Website Quality, Dependency Security, serta Vercel Preview sebelum digabungkan ke branch `main`.

## Lisensi

Source code website ini dilisensikan di bawah [MIT License](./LICENSE).

Sebagai bagian dari semangat berbagi ilmu, siapa pun dipersilakan mempelajari, menggunakan, dan mengembangkan source code ini sebagai referensi, inspirasi, dan benchmark pengembangan website.

Lisensi ini tidak mencakup logo, identitas organisasi, foto dokumentasi, materi pendidikan dan pelatihan, data peserta, karya tulis anggota, konten publikasi, maupun aset milik pihak ketiga.

Copyright © 2026 UKM-F RISET FISIB UTM.

Semoga setiap baris kode yang kami bagikan dapat memberikan manfaat dan menginspirasi lebih banyak karya.

---

Dikembangkan untuk UKM-F RISET FISIB Universitas Trunojoyo Madura.

**Departemen Komunikasi dan Informasi**

**Made with Love — #SemangatBerkarya**
