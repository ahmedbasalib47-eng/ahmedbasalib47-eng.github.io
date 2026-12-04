/** Edit this file to update your profile, experience, skills, and certificates.
 *  Each text has three versions: en (English), id (Indonesian), ar (Arabic). */
import type { Lang } from '../i18n/ui';
export type T = Record<Lang, string>;
export const tx = (v: T | string | undefined, l: Lang) => (v === undefined ? '' : typeof v === 'string' ? v : v[l]);

export const site = { email: 'ahmedbasalib47@gmail.com', phone: '+62 822-2701-8580', tel: '+6282227018580', whatsapp: 'https://wa.me/6282227018580', linkedin: 'https://www.linkedin.com/in/ahmed-basalib-b78a92358', github: 'https://github.com/ahmedbasalib47-eng', cv: '/cv/Ahmed_Basalib_CV.pdf' };

export const experience: { role: T; org: T; date: T; note?: T; img?: string }[] = [
  { role: { en: 'Head of Social Committee', id: 'Ketua Komite Sosial', ar: 'مسؤول اللجنة الاجتماعية' },
    org: { en: 'Yemeni Students Union in Indonesia', id: 'Persatuan Pelajar Yaman di Indonesia', ar: 'الاتحاد العام للطلاب اليمنيين في إندونيسيا' }, date: { en: '2025–2026', id: '2025–2026', ar: '2025–2026' },
    note: { en: "Named in the committee's quarterly reports", id: 'Tercantum dalam laporan triwulan komite', ar: 'مذكور في التقارير الربعية للجنة' } },
  { role: { en: 'Student Ambassador, Civil Engineering', id: 'Duta Mahasiswa, Teknik Sipil', ar: 'سفير طلابي لقسم الهندسة المدنية' },
    org: { en: 'UII Global', id: 'UII Global', ar: 'UII Global' }, date: { en: '2025–2026', id: '2025–2026', ar: '2025–2026' }, img: 'exp-ambassador' },
  { role: { en: 'Member, Event Division', id: 'Anggota Divisi Acara', ar: 'عضو قسم الفعاليات' },
    org: { en: 'UII Global', id: 'UII Global', ar: 'UII Global' }, date: { en: '2025/2026', id: '2025/2026', ar: '2025/2026' }, img: 'exp-event' },
  { role: { en: 'Online Volunteer, Agenda 2063 in Power Spaces', id: 'Relawan Daring, Agenda 2063 in Power Spaces', ar: 'متطوع عن بُعد، مبادرة Agenda 2063 in Power Spaces' },
    org: { en: 'UN Volunteers with UNDP', id: 'UN Volunteers bersama UNDP', ar: 'برنامج متطوعي الأمم المتحدة مع UNDP' },
    date: { en: 'From 30 July 2025', id: 'Mulai 30 Juli 2025', ar: 'ابتداءً من 30 يوليو 2025' },
    note: { en: '10 hours a week for 12 weeks', id: '10 jam per minggu selama 12 minggu', ar: '10 ساعات أسبوعيًا لمدة 12 أسبوعًا' }, img: 'exp-undp' },
  { role: { en: 'Online Volunteer, UNFPA report outreach', id: 'Relawan Daring, penyebaran laporan UNFPA', ar: 'متطوع عن بُعد، نشر تقرير UNFPA' },
    org: { en: 'UN Volunteers with UNFPA Morocco', id: 'UN Volunteers bersama UNFPA Maroko', ar: 'برنامج متطوعي الأمم المتحدة مع UNFPA المغرب' },
    date: { en: 'From 9 July 2025', id: 'Mulai 9 Juli 2025', ar: 'ابتداءً من 9 يوليو 2025' },
    note: { en: '5 hours a week for 2 weeks', id: '5 jam per minggu selama 2 minggu', ar: '5 ساعات أسبوعيًا لمدة أسبوعين' }, img: 'exp-unfpa' },
  { role: { en: 'Media Team, Election Committee Board', id: 'Tim Media, Panitia Pemilihan', ar: 'الفريق الإعلامي، لجنة الانتخابات' },
    org: { en: 'UII Global', id: 'UII Global', ar: 'UII Global' }, date: { en: '2024/2025', id: '2024/2025', ar: '2024/2025' }, img: 'exp-election' },
  { role: { en: 'Exclusive Gold Delegate, Action Youth Exchange Volunteer (AYEV) #4', id: 'Delegasi Exclusive Gold, Action Youth Exchange Volunteer (AYEV) #4', ar: 'مندوب فئة Exclusive Gold في برنامج Action Youth Exchange Volunteer (AYEV) #4' },
    org: { en: 'Indonesian Youth Action, in Singapore and Malaysia', id: 'Indonesian Youth Action, di Singapura dan Malaysia', ar: 'Indonesian Youth Action، في سنغافورة وماليزيا' },
    date: { en: '24–28 November 2025', id: '24–28 November 2025', ar: '24–28 نوفمبر 2025' },
    note: { en: 'Cross-border youth volunteer program on the Sustainable Development Goals', id: 'Program relawan pemuda lintas negara tentang Tujuan Pembangunan Berkelanjutan', ar: 'برنامج تطوعي شبابي عابر للحدود حول أهداف التنمية المستدامة' } },
  { role: { en: 'Contributor, Global Cultural Link Program', id: 'Kontributor, Global Cultural Link Program', ar: 'مشارك، برنامج Global Cultural Link' },
    org: { en: 'SMA Unggulan Rushd', id: 'SMA Unggulan Rushd', ar: 'مدرسة SMA Unggulan Rushd' },
    date: { en: '29 October 2025', id: '29 Oktober 2025', ar: '29 أكتوبر 2025' }, img: 'exp-rushd' },
];

const G: Record<string, T> = {
  award: { en: 'Award', id: 'Penghargaan', ar: 'جائزة' },
  programs: { en: 'Programs', id: 'Program', ar: 'البرامج' },
  lang: { en: 'Language and courses', id: 'Bahasa dan kursus', ar: 'اللغة والدورات' },
  other: { en: 'Other', id: 'Lainnya', ar: 'أخرى' },
};
const UII: T = { en: 'UII', id: 'UII', ar: 'الجامعة الإسلامية الإندونيسية' };
const DCE: T = { en: 'Department of Civil Engineering, UII', id: 'Program Studi Teknik Sipil, UII', ar: 'قسم الهندسة المدنية، الجامعة الإسلامية الإندونيسية' };
export const credentials: { group: T; title: string; org: T; date: T; note?: T; img: string; verify?: string }[] = [
  { group: G.award, title: 'Best Project-Based Presentation', org: DCE, date: { en: '25–29 August 2025', id: '25–29 Agustus 2025', ar: '25–29 أغسطس 2025' }, img: 'award-geoadventures' },
  { group: G.programs, title: 'GeoAdventures: Bridging Nature and Resilience', org: DCE, date: { en: '25–29 August 2025', id: '25–29 Agustus 2025', ar: '25–29 أغسطس 2025' }, note: { en: '90 hours', id: '90 jam', ar: '90 ساعة' }, img: 'geoadventures' },
  { group: G.programs, title: 'ASEAN Student Mobility 2026', org: UII, date: { en: '11–20 August 2026', id: '11–20 Agustus 2026', ar: '11–20 أغسطس 2026' }, note: { en: '180 hours', id: '180 jam', ar: '180 ساعة' }, img: 'asean-mobility' },
  { group: G.programs, title: 'UII-UMK-RUAS Nusantara Joint Architecture Design Studio', org: UII, date: { en: '10–12 November 2026', id: '10–12 November 2026', ar: '10–12 نوفمبر 2026' }, img: 'nusantara-studio' },
  { group: G.programs, title: 'FACE-IT: AI+X', org: { en: 'Universitas Brawijaya', id: 'Universitas Brawijaya', ar: 'جامعة براويجايا' }, date: { en: '15 September–21 November 2025', id: '15 September–21 November 2025', ar: '15 سبتمبر–21 نوفمبر 2025' }, img: 'face-it' },
  { group: G.lang, title: 'TOEFL ITP: 557, Silver (B2)', org: { en: 'ETS, through CILACS UII', id: 'ETS, melalui CILACS UII', ar: 'ETS، عبر مركز CILACS بالجامعة' }, date: { en: '12 May 2026', id: '12 Mei 2026', ar: '12 مايو 2026' }, img: 'toefl-itp' },
  { group: G.lang, title: 'What is Data Science?', org: { en: 'IBM and Coursera', id: 'IBM dan Coursera', ar: 'IBM وCoursera' }, date: { en: '27 November 2024', id: '27 November 2024', ar: '27 نوفمبر 2024' }, img: 'data-science', verify: 'https://www.coursera.org/verify/ENZL093TZSJU' },
  { group: G.other, title: 'Career Track Workshop', org: UII, date: { en: '6 June 2026', id: '6 Juni 2026', ar: '6 يونيو 2026' }, note: { en: '180 minutes', id: '180 menit', ar: '180 دقيقة' }, img: 'career-track' },
  { group: G.other, title: 'Entrepreneurship Track Workshop', org: UII, date: { en: '9 June 2026', id: '9 Juni 2026', ar: '9 يونيو 2026' }, note: { en: '235 minutes', id: '235 menit', ar: '235 دقيقة' }, img: 'entrepreneurship' },
  { group: G.other, title: 'NUNI International Seminar #8', org: { en: 'NUNI', id: 'NUNI', ar: 'شبكة NUNI' }, date: { en: '28 November 2024', id: '28 November 2024', ar: '28 نوفمبر 2024' }, img: 'nuni' },
  { group: G.other, title: 'Culture Quest: Jogja and Solo Markets', org: UII, date: { en: '21 June 2025', id: '21 Juni 2025', ar: '21 يونيو 2025' }, img: 'culture-quest' },
  { group: G.other, title: 'Global Village Summer Peak 2025', org: { en: 'AIESEC in UGM', id: 'AIESEC di UGM', ar: 'AIESEC في جامعة غادجاه مادا' }, date: { en: '26 July 2025', id: '26 Juli 2025', ar: '26 يوليو 2025' }, img: 'global-village' },
];

export const skills: { group: T; items: T; proof: string[] }[] = [
  { group: { en: 'Drawing', id: 'Gambar teknik', ar: 'الرسم الهندسي' }, items: { en: 'AutoCAD', id: 'AutoCAD', ar: 'AutoCAD' }, proof: ['P01', 'P02'] },
  { group: { en: '3D building models', id: 'Model bangunan 3D', ar: 'نمذجة المباني ثلاثية الأبعاد' }, items: { en: 'Revit', id: 'Revit', ar: 'Revit' }, proof: ['P01', 'P02'] },
  { group: { en: 'Structural analysis', id: 'Analisis struktur', ar: 'التحليل الإنشائي' }, items: { en: 'SAP2000', id: 'SAP2000', ar: 'SAP2000' }, proof: ['P01'] },
  { group: { en: 'Calculations', id: 'Perhitungan', ar: 'الحسابات' }, items: { en: 'Microsoft Excel', id: 'Microsoft Excel', ar: 'Microsoft Excel' }, proof: ['P01'] },
  { group: { en: 'Planning', id: 'Penjadwalan', ar: 'التخطيط والجدولة' }, items: { en: 'ProjectLibre', id: 'ProjectLibre', ar: 'ProjectLibre' }, proof: ['P01'] },
  { group: { en: 'Technical reports', id: 'Laporan teknis', ar: 'التقارير الفنية' }, items: { en: 'Report writing', id: 'Penulisan laporan', ar: 'كتابة التقارير' }, proof: ['P01', 'P04', 'P06'] },
  { group: { en: 'Laboratory', id: 'Laboratorium', ar: 'المختبر' }, items: { en: 'Fluid and soil mechanics tests', id: 'Uji mekanika fluida dan mekanika tanah', ar: 'اختبارات ميكانيكا الموائع وميكانيكا التربة' }, proof: ['P05', 'P07'] },
  { group: { en: 'Research', id: 'Penelitian', ar: 'البحث' }, items: { en: 'Literature review', id: 'Kajian pustaka', ar: 'مراجعة الأدبيات' }, proof: ['R01'] },
];

/** Logbook on the home page: newest first. Add one line for each new piece of work. */
export const logbook: { date: string; text: T; href: string }[] = [
  { date: '2026-12', href: '/projects/p01-five-storey-building/', text: { en: 'Portfolio linked with LinkedIn; original AutoCAD, Revit, and SAP2000 files published.', id: 'Portofolio terhubung dengan LinkedIn; berkas asli AutoCAD, Revit, dan SAP2000 dipublikasikan.', ar: 'ربط الموقع بحساب LinkedIn ونشر الملفات الأصلية لبرامج AutoCAD وRevit وSAP2000.' } },
  { date: '2026-11', href: '/projects/p01-five-storey-building/', text: { en: 'Five-storey building completed: drawings, Revit model, SAP2000 analysis, and schedule.', id: 'Gedung lima lantai selesai: gambar, model Revit, analisis SAP2000, dan jadwal.', ar: 'اكتمال مشروع المبنى ذي الطوابق الخمسة: اللوحات ونموذج Revit وتحليل SAP2000 والجدول الزمني.' } },
  { date: '2026-11', href: '/projects/p06-steel-bridges/', text: { en: 'Field study of two steel bridges in Sleman for Steel Structures.', id: 'Studi lapangan dua jembatan baja di Sleman untuk mata kuliah Struktur Baja.', ar: 'دراسة ميدانية لجسرين فولاذيين في سليمان لمقرر المنشآت الفولاذية.' } },
  { date: '2026-11', href: '/credentials/', text: { en: 'UII-UMK-RUAS Nusantara Joint Architecture Design Studio.', id: 'UII-UMK-RUAS Nusantara Joint Architecture Design Studio.', ar: 'المشاركة في استوديو التصميم المعماري المشترك UII-UMK-RUAS Nusantara.' } },
  { date: '2026-08', href: '/credentials/', text: { en: 'ASEAN Student Mobility 2026, 180 hours.', id: 'ASEAN Student Mobility 2026, 180 jam.', ar: 'برنامج ASEAN Student Mobility 2026، بواقع 180 ساعة.' } },
  { date: '2026-05', href: '/about/', text: { en: 'TOEFL ITP 557, Silver (B2).', id: 'TOEFL ITP 557, Silver (B2).', ar: 'اجتياز اختبار TOEFL ITP بدرجة 557، المستوى الفضي (B2).' } },
  { date: '2025-11', href: '/experience/', text: { en: 'Delegate at AYEV #4 in Singapore and Malaysia.', id: 'Delegasi AYEV #4 di Singapura dan Malaysia.', ar: 'مندوب في برنامج AYEV #4 في سنغافورة وماليزيا.' } },
  { date: '2025-08', href: '/credentials/', text: { en: 'Best Project-Based Presentation award, GeoAdventures.', id: 'Penghargaan Best Project-Based Presentation, GeoAdventures.', ar: 'جائزة أفضل عرض قائم على مشروع في برنامج GeoAdventures.' } },
];
