---
code: P01
title: "Gedung Serbaguna Lima Lantai"
date: "November 2026"
type: "Proyek akademik mandiri"
software: [AutoCAD 2027, Revit 2027, SAP2000 v27.1, Excel, ProjectLibre]
status: "Dimodelkan dan dianalisis"
summary: "Kajian gedung beton bertulang berisi toko, kantor, dan apartemen, mulai dari gambar awal hingga rencana pelaksanaan."
group: Design
featured: true
cover: p01/street
gallery:
  - { file: p01/section, title: "Potongan A-A", tool: "AutoCAD" }
  - { file: p01/elevation, title: "Tampak selatan", tool: "AutoCAD" }
  - { file: p01/plan-gf, title: "Denah lantai dasar", tool: "Revit" }
  - { file: p01/plan-typ, title: "Denah lantai apartemen", tool: "Revit" }
  - { file: p01/framing, title: "Denah balok lantai 1", tool: "Revit" }
  - { file: p01/details, title: "Detail balok dan kolom", tool: "AutoCAD" }
  - { file: p01/cutaway, title: "Lantai apartemen dalam 3D", tool: "Revit" }
  - { file: p01/structure, title: "Model struktur", tool: "Revit" }
  - { file: p01/rebar, title: "Penulangan tipikal", tool: "Revit" }
  - { file: p01/sap, title: "Rangka analisis", tool: "Data SAP2000" }
  - { file: p01/gantt, title: "Rencana pelaksanaan", tool: "Bagan penjadwalan" }
reports:
  - { title: "laporan proyek", file: P01_Five-Storey_Building_Report.pdf, pages: 73 }
---
## Permasalahan
Merancang gedung lima lantai pada lokasi asumsi di Yogyakarta, daerah dengan risiko gempa yang tinggi.

## Gedung
- Ukuran: 24 x 18 m, dengan luas lantai 2.160 m²
- Lantai dasar: tiga toko, pintu masuk, dan delapan tempat parkir
- Lantai 1: kantor
- Tiga lantai atas: masing-masing dua apartemen tiga kamar tidur
- Struktur: sistem rangka pemikul momen khusus (SRPMK) beton bertulang

## Metode
1. Menetapkan kriteria desain, beban, dan asumsi.
2. Menggambar gedung di AutoCAD.
3. Membandingkan dua sistem struktur di SAP2000.
4. Memeriksa struktur dengan perhitungan manual terpisah.
5. Menyusun model Revit yang terkoordinasi.
6. Menghitung volume material dan menyusun rencana pelaksanaan.

Model dan gambar dibuat dengan skrip Python, C#, dan AutoLISP dari tabel data yang sama.

## Hasil dalam laporan
| Item | Hasil |
|---|---|
| Elemen rangka | 333, tanpa kesalahan desain yang dilaporkan |
| Kolom | 600 x 600 mm |
| Gaya geser dasar rencana | 2.342 kN dari model; 2.281 kN dari hitungan manual |
| Beton | 945,96 m³ |
| Tulangan | 126,85 t |
| Rencana waktu pelaksanaan | 289 hari kerja |
| Set gambar Revit | 16 lembar A3 |
| Benturan model yang belum terselesaikan | 0 |

## Batasan
- Lokasi dan kondisi tanah diasumsikan. Tidak ada uji tanah.
- Harga dan sistem utilitas gedung belum lengkap.
- Beberapa pasal standar masih perlu diperiksa.
- Pemeriksaan simpangan antarlantai belum final. Satu ketentuan standar gempa masih perlu diperiksa.
- Ini karya mahasiswa dan tidak untuk pelaksanaan konstruksi.

## Pelajaran utama
Kolom 500 mm lolos pemeriksaan elemen, tetapi gagal pada geser joint. Joint balok-kolom yang menentukan ukuran akhir kolom.
