/** Interface text in English, Indonesian and Arabic. Edit wording here; every page reads from this file. */
export const langs = ['en', 'id', 'ar'] as const;
export type Lang = (typeof langs)[number];
export const langNames: Record<Lang, string> = { en: 'EN', id: 'ID', ar: 'العربية' };
export const dir = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');
/** Path of a page in a language: English has no prefix. */
export const path = (l: Lang, p: string) => (l === 'en' ? p : `/${l}${p}`);
/** Same page in another language, from the current URL. */
export const swap = (pathname: string, to: Lang) => { const rest = pathname.replace(/^\/(id|ar)(?=\/)/, ''); return path(to, rest || '/'); };
export const staticLangPaths = () => langs.map((l) => ({ params: { lang: l === 'en' ? undefined : l }, props: { lang: l } }));

const en = {
  name: 'Ahmed Mohammed Ahmed Basalib', short: 'Ahmed Basalib', brandLine: 'Civil Engineering · UII', kicker: 'Civil Engineering · Design · Construction', elev: 'Elevation drawn for this site: a five-storey frame on grids A to F, and a frame under construction. Not to scale.',
  footerLine: 'Civil Engineering, Universitas Islam Indonesia',
  metaDescription: 'Civil Engineering student at Universitas Islam Indonesia. Projects, research, and experience.',
  skip: 'Skip to content', menu: 'Main', languages: 'Language',
  nav: { projects: 'Projects', research: 'Research', experience: 'Experience', credentials: 'Credentials', about: 'About', cv: 'CV', contact: 'Contact' },
  footer: { pages: 'Pages', contact: 'Contact', updated: 'Updated', updatedValue: 'December 2026', rights: 'All rights reserved.' },
  sheet: 'Sheet',
  home: {
    open: 'Open to internships and research', stats: { projects: 'Projects', pages: 'Report pages', files: 'Original model files', roles: 'Roles', certs: 'Certificates', langs: 'Languages' }, log: 'Logbook', logLead: 'Recent work and milestones, newest first.',
    title: 'Ahmed Basalib: Civil Engineering Student',
    lead: 'International Civil Engineering student at Universitas Islam Indonesia, Yogyakarta. I design, model, and study buildings, with a focus on safe structures and better construction.',
    seeProjects: 'See projects', seeResearch: 'See research', seeCv: 'See CV', portrait: 'Ahmed Basalib in a dark suit and tie',
    tb: [['Program', 'Civil Engineering, International Program'], ['University', 'Universitas Islam Indonesia'], ['Open to', 'Internships and research']] as [string, string][],
    oneBuilding: 'One building, from drawing to analysis',
    stages: [['section', 'Drawn', 'in AutoCAD'], ['structure', 'Modeled', 'in Revit'], ['sap', 'Analyzed', 'in SAP2000']],
    projects: 'Projects', allProjects: 'See all projects',
    researchTitle: 'Better standard homes, faster', researchLead: 'My research paper studies how AI tools could help create safe, standard house designs in Indonesia.',
    researchMeta: 'Research paper. In progress.', readPaper: 'Read about the paper',
    experience: 'Experience', allExperience: 'See all experience', credentials: 'Credentials', allCredentials: 'See all credentials',
  },
  projects: { title: 'Projects', lead: 'Design, construction, laboratory, and structural study projects.', register: 'Register', count: 'Projects', fields: 'Fields', filter: 'Filter projects', all: 'All', groups: { Design: 'Design', Construction: 'Construction', Laboratory: 'Laboratory', Study: 'Study' } as Record<string, string> },
  project: { filesNote: 'Original files open in the software named on each card.', filesTitle: 'Project files', docs: 'Documents', sources: 'Original software files', download: 'Download', openPdf: 'Open', theme: 'Switch light or dark mode', type: 'Type', date: 'Date', role: 'Role', team: 'Team', software: 'Software', status: 'Status', drawings: 'Drawing set', charts: 'Charts and results', zoomHint: 'Select an image to open it and zoom in.', next: 'Next project', open: 'Open the', pages: 'pages', viewer: 'Image viewer', zoomIn: 'Zoom in', zoomOut: 'Zoom out', close: 'Close', pdfNote: 'Reports are in English.' },
  research: {
    title: 'Better standard homes, faster', meta: 'A research paper in progress on standard house design in Indonesia.',
    paperTitle: 'An AI-Driven Framework for the Standardization Phase of Construction Automation in Developing Countries’ Mass Housing Projects',
    tb: [['Type', 'Research paper'], ['Role', 'Student author'], ['Supervisor', 'Dr. Albani Musyafa, S.T., M.T., Ph.D.'], ['Period', '2026 to present'], ['Status', 'In progress; not submitted']] as [string, string][],
    problem: 'The problem', problemText: 'The proposal reports that Indonesia targets three million homes a year, while industry capacity is about one million.',
    question: 'The question', questionText: 'How could AI help create safe, standard house designs for Yogyakarta?', questionNote: 'The study looks at single-storey homes of 36 m².',
    tools: 'Three tools, one framework', toolList: [['Create', 'One tool makes possible house designs.'], ['Check', 'One tool compares designs with building rules.'], ['Predict', 'One tool estimates how materials may perform.']],
    progress: 'Progress', progressNote: 'Results are not public yet.',
    steps: [['Proposal', 'done'], ['Literature review', 'done'], ['First working model', 'done'], ['First manuscript draft', 'done'], ['Human and expert checks', 'now'], ['Submission', 'later']] as [string, string][],
    state: { done: 'Done', now: 'In progress', later: 'Not started' } as Record<string, string>,
  },
  experience: { title: 'Experience', certs: 'Certificates', certHint: 'Certificates for the roles above. Select one to open it and zoom in.', cert: 'Certificate', lead: 'Student leadership and international volunteering.', roles: 'Roles', period: 'Period', periodValue: '2024 to 2026' },
  credentials: { verify: 'Verify certificate', title: 'Credentials', lead: 'Awards, programs, language results, and courses.', count: 'Certificates', record: 'Record', cols: ['Title', 'Organization', 'Date', 'Length'], certificates: 'Certificates', hint: 'Select a certificate to open it.' },
  about: {
    title: 'About', lead: 'I am a third-year international Civil Engineering student in the International Program at Universitas Islam Indonesia.',
    tb: [['Study', 'Bachelor of Civil Engineering'], ['Started', '2024'], ['Location', 'Yogyakarta, Indonesia']] as [string, string][],
    work: 'My work', workText: 'My work combines drawing, 3D building models, structural analysis, and research on better housing.',
    interests: 'Interests', interestList: ['Structural engineering', '3D building models (BIM)', 'Earthquakes and disaster risk', 'Construction management', 'Sustainable infrastructure'],
    skills: 'Skills with proof', skillCols: ['Area', 'Skill', 'See it in'],
    education: 'Education', eduUii: 'Bachelor of Civil Engineering, International Program, 2024 to present', school: 'Alnahdah Secondary School',
    languages: 'Languages', langList: [['Arabic', 'native'], ['English', 'B2, TOEFL ITP 557'], ['Indonesian', 'beginner']] as [string, string][],
  },
  cv: {
    title: 'CV', lead: 'Civil Engineering student seeking internships and research opportunities.', tb: [['Location', 'Yogyakarta, Indonesia']] as [string, string][],
    download: 'Download CV (PDF)', preparing: 'A PDF version is being prepared.', pdfNote: 'The PDF is in English.',
    education: 'Education', eduText: ['Universitas Islam Indonesia', 'Bachelor of Civil Engineering, International Program', '2024 to present'],
    projects: 'Projects', paper: 'Housing research paper, in progress', skills: 'Skills', experience: 'Experience', awards: 'Award and programs', languages: 'Languages',
    langLine: 'Arabic (native), English (B2, TOEFL ITP 557), Indonesian (beginner)',
  },
  contact: { emailNote: 'Email is the best way to reach me.', title: 'Contact', lead: 'Open to internships, research, scholarships, and exchange programs.', tb: [['Location', 'Yogyakarta, Indonesia']] as [string, string][], later: 'More contact links will be added soon.', email: 'Email', phone: 'Phone', github: 'GitHub profile' },
  notFound: { title: 'Page not found', home: 'Go to the home page' },
};

type Dict = typeof en;

const id: Dict = {
  name: 'Ahmed Mohammed Ahmed Basalib', short: 'Ahmed Basalib', brandLine: 'Teknik Sipil · UII', kicker: 'Teknik Sipil · Desain · Konstruksi', elev: 'Gambar tampak untuk situs ini: rangka lima lantai pada as A sampai F, dan rangka yang sedang dibangun. Tanpa skala.',
  footerLine: 'Teknik Sipil, Universitas Islam Indonesia',
  metaDescription: 'Mahasiswa Teknik Sipil di Universitas Islam Indonesia. Proyek, penelitian, dan pengalaman.',
  skip: 'Lewati ke konten', menu: 'Utama', languages: 'Bahasa',
  nav: { projects: 'Proyek', research: 'Penelitian', experience: 'Pengalaman', credentials: 'Sertifikat', about: 'Tentang', cv: 'CV', contact: 'Kontak' },
  footer: { pages: 'Halaman', contact: 'Kontak', updated: 'Diperbarui', updatedValue: 'Desember 2026', rights: 'Hak cipta dilindungi.' },
  sheet: 'Lembar',
  home: {
    open: 'Terbuka untuk magang dan penelitian', stats: { projects: 'Proyek', pages: 'Halaman laporan', files: 'Berkas model asli', roles: 'Peran', certs: 'Sertifikat', langs: 'Bahasa' }, log: 'Catatan', logLead: 'Pekerjaan dan pencapaian terbaru, dari yang terbaru.',
    title: 'Ahmed Basalib: Mahasiswa Teknik Sipil',
    lead: 'Mahasiswa internasional Teknik Sipil di Universitas Islam Indonesia, Yogyakarta. Saya merancang, memodelkan, dan mengkaji bangunan, dengan fokus pada struktur yang aman dan konstruksi yang lebih baik.',
    seeProjects: 'Lihat proyek', seeResearch: 'Lihat penelitian', seeCv: 'Lihat CV', portrait: 'Ahmed Basalib mengenakan jas gelap dan dasi',
    tb: [['Program', 'Teknik Sipil, Program Internasional'], ['Universitas', 'Universitas Islam Indonesia'], ['Terbuka untuk', 'Magang dan penelitian']],
    oneBuilding: 'Satu bangunan, dari gambar hingga analisis',
    stages: [['section', 'Digambar', 'di AutoCAD'], ['structure', 'Dimodelkan', 'di Revit'], ['sap', 'Dianalisis', 'di SAP2000']],
    projects: 'Proyek', allProjects: 'Lihat semua proyek',
    researchTitle: 'Rumah standar yang lebih baik, lebih cepat', researchLead: 'Makalah penelitian saya mengkaji bagaimana alat AI dapat membantu menyusun desain rumah standar yang aman di Indonesia.',
    researchMeta: 'Makalah penelitian. Sedang berjalan.', readPaper: 'Baca tentang makalah ini',
    experience: 'Pengalaman', allExperience: 'Lihat semua pengalaman', credentials: 'Sertifikat', allCredentials: 'Lihat semua sertifikat',
  },
  projects: { title: 'Proyek', lead: 'Proyek perancangan, konstruksi, laboratorium, dan kajian struktur.', register: 'Daftar', count: 'Proyek', fields: 'Bidang', filter: 'Saring proyek', all: 'Semua', groups: { Design: 'Perancangan', Construction: 'Konstruksi', Laboratory: 'Laboratorium', Study: 'Kajian' } },
  project: { filesNote: 'Berkas asli dibuka dengan perangkat lunak yang tertera pada setiap kartu.', filesTitle: 'Berkas proyek', docs: 'Dokumen', sources: 'Berkas asli perangkat lunak', download: 'Unduh', openPdf: 'Buka', theme: 'Ganti mode terang atau gelap', type: 'Jenis', date: 'Tanggal', role: 'Peran', team: 'Tim', software: 'Perangkat lunak', status: 'Status', drawings: 'Set gambar', charts: 'Grafik dan hasil', zoomHint: 'Pilih gambar untuk membuka dan memperbesarnya.', next: 'Proyek berikutnya', open: 'Buka', pages: 'halaman', viewer: 'Penampil gambar', zoomIn: 'Perbesar', zoomOut: 'Perkecil', close: 'Tutup', pdfNote: 'Laporan tersedia dalam bahasa Inggris.' },
  research: {
    title: 'Rumah standar yang lebih baik, lebih cepat', meta: 'Makalah penelitian yang sedang berjalan tentang desain rumah standar di Indonesia.',
    paperTitle: 'An AI-Driven Framework for the Standardization Phase of Construction Automation in Developing Countries’ Mass Housing Projects',
    tb: [['Jenis', 'Makalah penelitian'], ['Peran', 'Penulis mahasiswa'], ['Pembimbing', 'Dr. Albani Musyafa, S.T., M.T., Ph.D.'], ['Periode', '2026 sampai sekarang'], ['Status', 'Sedang berjalan; belum diajukan']],
    problem: 'Masalah', problemText: 'Proposal penelitian mencatat bahwa Indonesia menargetkan tiga juta rumah per tahun, sedangkan kapasitas industri sekitar satu juta.',
    question: 'Pertanyaan', questionText: 'Bagaimana AI dapat membantu menyusun desain rumah standar yang aman untuk Yogyakarta?', questionNote: 'Kajian ini berfokus pada rumah satu lantai seluas 36 m².',
    tools: 'Tiga alat, satu kerangka', toolList: [['Membuat', 'Satu alat menghasilkan alternatif desain rumah.'], ['Memeriksa', 'Satu alat membandingkan desain dengan aturan bangunan.'], ['Memprediksi', 'Satu alat memperkirakan kinerja material.']],
    progress: 'Kemajuan', progressNote: 'Hasil penelitian belum dipublikasikan.',
    steps: [['Proposal', 'done'], ['Kajian pustaka', 'done'], ['Model kerja pertama', 'done'], ['Draf naskah pertama', 'done'], ['Pemeriksaan oleh manusia dan pakar', 'now'], ['Pengajuan', 'later']],
    state: { done: 'Selesai', now: 'Sedang berjalan', later: 'Belum dimulai' },
  },
  experience: { title: 'Pengalaman', certs: 'Sertifikat', certHint: 'Sertifikat untuk peran di atas. Pilih salah satu untuk membuka dan memperbesarnya.', cert: 'Sertifikat', lead: 'Kepemimpinan mahasiswa dan kegiatan relawan internasional.', roles: 'Peran', period: 'Periode', periodValue: '2024 sampai 2026' },
  credentials: { verify: 'Verifikasi sertifikat', title: 'Sertifikat', lead: 'Penghargaan, program, hasil tes bahasa, dan kursus.', count: 'Sertifikat', record: 'Daftar', cols: ['Judul', 'Penyelenggara', 'Tanggal', 'Durasi'], certificates: 'Sertifikat', hint: 'Pilih sertifikat untuk membukanya.' },
  about: {
    title: 'Tentang', lead: 'Saya mahasiswa internasional Teknik Sipil tahun ketiga di Program Internasional Universitas Islam Indonesia.',
    tb: [['Studi', 'Sarjana Teknik Sipil'], ['Mulai', '2024'], ['Lokasi', 'Yogyakarta, Indonesia']],
    work: 'Karya saya', workText: 'Karya saya menggabungkan gambar teknik, model bangunan 3D, analisis struktur, dan penelitian tentang hunian yang lebih baik.',
    interests: 'Minat', interestList: ['Rekayasa struktur', 'Model bangunan 3D (BIM)', 'Gempa bumi dan risiko bencana', 'Manajemen konstruksi', 'Infrastruktur berkelanjutan'],
    skills: 'Keterampilan dan buktinya', skillCols: ['Bidang', 'Keterampilan', 'Lihat di'],
    education: 'Pendidikan', eduUii: 'Sarjana Teknik Sipil, Program Internasional, 2024 sampai sekarang', school: 'Sekolah Menengah Alnahdah',
    languages: 'Bahasa', langList: [['Arab', 'bahasa ibu'], ['Inggris', 'B2, TOEFL ITP 557'], ['Indonesia', 'pemula']],
  },
  cv: {
    title: 'CV', lead: 'Mahasiswa Teknik Sipil yang mencari kesempatan magang dan penelitian.', tb: [['Lokasi', 'Yogyakarta, Indonesia']],
    download: 'Unduh CV (PDF)', preparing: 'Versi PDF sedang disiapkan.', pdfNote: 'PDF tersedia dalam bahasa Inggris.',
    education: 'Pendidikan', eduText: ['Universitas Islam Indonesia', 'Sarjana Teknik Sipil, Program Internasional', '2024 sampai sekarang'],
    projects: 'Proyek', paper: 'Makalah penelitian tentang hunian, sedang berjalan', skills: 'Keterampilan', experience: 'Pengalaman', awards: 'Penghargaan dan program', languages: 'Bahasa',
    langLine: 'Arab (bahasa ibu), Inggris (B2, TOEFL ITP 557), Indonesia (pemula)',
  },
  contact: { emailNote: 'Email adalah cara terbaik untuk menghubungi saya.', title: 'Kontak', lead: 'Terbuka untuk magang, penelitian, beasiswa, dan program pertukaran.', tb: [['Lokasi', 'Yogyakarta, Indonesia']], later: 'Tautan kontak lainnya akan segera ditambahkan.', email: 'Email', phone: 'Telepon', github: 'Profil GitHub' },
  notFound: { title: 'Halaman tidak ditemukan', home: 'Kembali ke beranda' },
};

const ar: Dict = {
  name: 'أحمد محمد أحمد باصليب', short: 'أحمد باصليب', brandLine: 'الهندسة المدنية · UII', kicker: 'الهندسة المدنية · التصميم · التشييد', elev: 'رسم واجهة أُعدّ لهذا الموقع: هيكل من خمسة طوابق على المحاور من A إلى F، وهيكل قيد الإنشاء. بدون مقياس.',
  footerLine: 'الهندسة المدنية، الجامعة الإسلامية الإندونيسية',
  metaDescription: 'طالب هندسة مدنية في الجامعة الإسلامية الإندونيسية. المشاريع والبحث والخبرات.',
  skip: 'انتقل إلى المحتوى', menu: 'القائمة الرئيسية', languages: 'اللغة',
  nav: { projects: 'المشاريع', research: 'البحث', experience: 'الخبرات', credentials: 'الشهادات', about: 'نبذة عني', cv: 'السيرة الذاتية', contact: 'التواصل' },
  footer: { pages: 'الصفحات', contact: 'التواصل', updated: 'آخر تحديث', updatedValue: 'ديسمبر 2026', rights: 'جميع الحقوق محفوظة.' },
  sheet: 'اللوحة',
  home: {
    open: 'متاح للتدريب والبحث', stats: { projects: 'المشاريع', pages: 'صفحات التقارير', files: 'ملفات النماذج الأصلية', roles: 'الأدوار', certs: 'الشهادات', langs: 'اللغات' }, log: 'سجل الأعمال', logLead: 'أحدث الأعمال والمحطات، من الأحدث إلى الأقدم.',
    title: 'أحمد باصليب: طالب هندسة مدنية',
    lead: 'طالب دولي في الهندسة المدنية بالجامعة الإسلامية الإندونيسية في يوجياكارتا. أصمّم المباني وأنمذجها وأدرسها، مع التركيز على سلامة المنشآت وتحسين أساليب البناء.',
    seeProjects: 'عرض المشاريع', seeResearch: 'عرض البحث', seeCv: 'السيرة الذاتية', portrait: 'أحمد باصليب ببدلة داكنة وربطة عنق',
    tb: [['البرنامج', 'الهندسة المدنية، البرنامج الدولي'], ['الجامعة', 'الجامعة الإسلامية الإندونيسية'], ['متاح لـ', 'التدريب والبحث']],
    oneBuilding: 'مبنى واحد، من الرسم إلى التحليل',
    stages: [['section', 'رُسم', 'في AutoCAD'], ['structure', 'نُمذج', 'في Revit'], ['sap', 'حُلّل', 'في SAP2000']],
    projects: 'المشاريع', allProjects: 'عرض جميع المشاريع',
    researchTitle: 'مساكن نموذجية أفضل وأسرع', researchLead: 'تدرس ورقتي البحثية كيف يمكن لأدوات الذكاء الاصطناعي أن تساعد في إعداد تصاميم نموذجية آمنة للمساكن في إندونيسيا.',
    researchMeta: 'ورقة بحثية قيد الإعداد.', readPaper: 'اقرأ عن الورقة البحثية',
    experience: 'الخبرات', allExperience: 'عرض جميع الخبرات', credentials: 'الشهادات', allCredentials: 'عرض جميع الشهادات',
  },
  projects: { title: 'المشاريع', lead: 'مشاريع في التصميم والتنفيذ والمختبرات ودراسة المنشآت.', register: 'السجل', count: 'المشاريع', fields: 'المجالات', filter: 'تصفية المشاريع', all: 'الكل', groups: { Design: 'التصميم', Construction: 'التنفيذ', Laboratory: 'المختبر', Study: 'دراسة' } },
  project: { filesNote: 'تُفتح الملفات الأصلية بالبرنامج المذكور في كل بطاقة.', filesTitle: 'ملفات المشروع', docs: 'المستندات', sources: 'الملفات الأصلية للبرامج', download: 'تنزيل', openPdf: 'فتح', theme: 'التبديل بين الوضع الفاتح والداكن', type: 'النوع', date: 'التاريخ', role: 'الدور', team: 'الفريق', software: 'البرامج', status: 'الحالة', drawings: 'مجموعة اللوحات', charts: 'الرسوم البيانية والنتائج', zoomHint: 'اختر صورة لفتحها وتكبيرها.', next: 'المشروع التالي', open: 'افتح', pages: 'صفحة', viewer: 'عارض الصور', zoomIn: 'تكبير', zoomOut: 'تصغير', close: 'إغلاق', pdfNote: 'التقارير باللغة الإنجليزية.' },
  research: {
    title: 'مساكن نموذجية أفضل وأسرع', meta: 'ورقة بحثية قيد الإعداد عن التصاميم النموذجية للمساكن في إندونيسيا.',
    paperTitle: 'An AI-Driven Framework for the Standardization Phase of Construction Automation in Developing Countries’ Mass Housing Projects',
    tb: [['النوع', 'ورقة بحثية'], ['الدور', 'مؤلف (طالب)'], ['المشرف', 'Dr. Albani Musyafa, S.T., M.T., Ph.D.'], ['الفترة', 'من 2026 حتى الآن'], ['الحالة', 'قيد الإعداد؛ لم تُقدَّم بعد']],
    problem: 'المشكلة', problemText: 'يذكر مقترح البحث أن إندونيسيا تستهدف بناء ثلاثة ملايين مسكن سنويًا، بينما تبلغ قدرة القطاع نحو مليون مسكن.',
    question: 'سؤال البحث', questionText: 'كيف يمكن للذكاء الاصطناعي أن يساعد في إعداد تصاميم نموذجية آمنة للمساكن في يوجياكارتا؟', questionNote: 'تتناول الدراسة المساكن ذات الطابق الواحد بمساحة 36 م².',
    tools: 'ثلاث أدوات في إطار واحد', toolList: [['التوليد', 'أداة تقترح تصاميم ممكنة للمساكن.'], ['التحقق', 'أداة تقارن التصاميم بأنظمة البناء.'], ['التنبؤ', 'أداة تقدّر أداء المواد.']],
    progress: 'مراحل التقدم', progressNote: 'لم تُنشر النتائج بعد.',
    steps: [['المقترح', 'done'], ['مراجعة الأدبيات', 'done'], ['النموذج العملي الأول', 'done'], ['المسودة الأولى للورقة', 'done'], ['مراجعة بشرية ومراجعة الخبراء', 'now'], ['التقديم للنشر', 'later']],
    state: { done: 'منجز', now: 'قيد التنفيذ', later: 'لم يبدأ' },
  },
  experience: { title: 'الخبرات', certs: 'الشهادات', certHint: 'شهادات الأدوار المذكورة أعلاه. اختر شهادة لفتحها وتكبيرها.', cert: 'الشهادة', lead: 'القيادة الطلابية والتطوع الدولي.', roles: 'الأدوار', period: 'الفترة', periodValue: 'من 2024 إلى 2026' },
  credentials: { verify: 'التحقق من الشهادة', title: 'الشهادات', lead: 'الجوائز والبرامج ونتائج اللغة والدورات.', count: 'الشهادات', record: 'السجل', cols: ['العنوان', 'الجهة', 'التاريخ', 'المدة'], certificates: 'صور الشهادات', hint: 'اختر شهادة لفتحها.' },
  about: {
    title: 'نبذة عني', lead: 'أنا طالب دولي في السنة الثالثة بقسم الهندسة المدنية، أدرس في البرنامج الدولي بالجامعة الإسلامية الإندونيسية.',
    tb: [['الدراسة', 'بكالوريوس الهندسة المدنية'], ['البداية', '2024'], ['الموقع', 'يوجياكارتا، إندونيسيا']],
    work: 'عملي', workText: 'يجمع عملي بين الرسم الهندسي ونمذجة المباني ثلاثية الأبعاد والتحليل الإنشائي والبحث في تحسين المساكن.',
    interests: 'اهتماماتي', interestList: ['الهندسة الإنشائية', 'نمذجة معلومات البناء (BIM)', 'الزلازل ومخاطر الكوارث', 'إدارة المشاريع الإنشائية', 'البنية التحتية المستدامة'],
    skills: 'المهارات وأدلتها', skillCols: ['المجال', 'المهارة', 'تجدها في'],
    education: 'التعليم', eduUii: 'بكالوريوس الهندسة المدنية، البرنامج الدولي، من 2024 حتى الآن', school: 'مدرسة النهضة الثانوية',
    languages: 'اللغات', langList: [['العربية', 'اللغة الأم'], ['الإنجليزية', 'B2، اختبار TOEFL ITP بدرجة 557'], ['الإندونيسية', 'مستوى مبتدئ']],
  },
  cv: {
    title: 'السيرة الذاتية', lead: 'طالب هندسة مدنية يبحث عن فرص التدريب والبحث.', tb: [['الموقع', 'يوجياكارتا، إندونيسيا']],
    download: 'تنزيل السيرة الذاتية (PDF)', preparing: 'نسخة PDF قيد الإعداد.', pdfNote: 'ملف PDF باللغة الإنجليزية.',
    education: 'التعليم', eduText: ['الجامعة الإسلامية الإندونيسية', 'بكالوريوس الهندسة المدنية، البرنامج الدولي', 'من 2024 حتى الآن'],
    projects: 'المشاريع', paper: 'ورقة بحثية عن المساكن، قيد الإعداد', skills: 'المهارات', experience: 'الخبرات', awards: 'الجائزة والبرامج', languages: 'اللغات',
    langLine: 'العربية (اللغة الأم)، الإنجليزية (B2، TOEFL ITP بدرجة 557)، الإندونيسية (مبتدئ)',
  },
  contact: { emailNote: 'البريد الإلكتروني هو أفضل وسيلة للتواصل معي.', title: 'التواصل', lead: 'متاح لفرص التدريب والبحث والمنح الدراسية وبرامج التبادل.', tb: [['الموقع', 'يوجياكارتا، إندونيسيا']], later: 'ستُضاف روابط تواصل أخرى قريبًا.', email: 'البريد الإلكتروني', phone: 'الهاتف', github: 'حساب GitHub' },
  notFound: { title: 'الصفحة غير موجودة', home: 'العودة إلى الصفحة الرئيسية' },
};

export const ui: Record<Lang, Dict> = { en, id, ar };
export const t = (l: Lang) => ui[l];
