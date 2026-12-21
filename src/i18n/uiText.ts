import { Language } from './LanguageContext';
import { PageId } from '../pages/types';

export interface RouteLabelSet {
  label: string;
  pageTitle: string;
  subtitle: string;
}

export interface UIText {
  skipToContent: string;
  navMainAria: string;
  navQuickAria: string;
  printLabel: string;
  themeLight: string;
  themeDark: string;
  themeStatusDark: string;
  themeStatusLight: string;
  themePinned: string;
  themeSystem: string;
  cursorHome: string;
  cursorPrint: string;
  cursorTheme: string;
  cursorChatWa: string;
  cursorEmailCopy: string;
  cursorCopied: string;
  cursorOpen: string;
  cursorView: string;
  copiedAnnouncement: (label: string) => string;
  copyFailedAnnouncement: (label: string) => string;
  navAnnouncement: (label: string) => string;
  preloader: {
    badge: string;
    subtitle: string;
    loading: string;
  };
  curtain: {
    pagePrefix: string;
  };
  routes: Record<PageId, RouteLabelSet>;
  hero: {
    roleLeft: string;
    roleRight: string;
    cursorEmbedded: string;
    cursorEnergy: string;
    cursorZoomPhoto: string;
    zoomPhotoLabel: string;
    zoomPhotoAria: string;
    modeEmbedded: string;
    modeEnergy: string;
    modeSwitcherAria: string;
    subtitleEmbedded: string;
    subtitleEnergy: string;
    ctaExperience: string;
    ctaWhatsApp: string;
    emailCopied: string;
    tapToZoomHint: string;
    closePhotoAria: string;
    emblemRingText: string;
    emblemAria: string;
    badgesEmbedded: { label: string; sublabel: string; page: PageId }[];
    badgesEnergy: { label: string; sublabel: string; page: PageId }[];
  };
  deck: {
    ariaLabel: string;
    prevAria: string;
    nextAria: string;
    cursorDragInspect: string;
    cursorDragMove: string;
    cursorReleaseNext: string;
    cursorReleasePrev: string;
    cursorSelectCard: string;
    pillReleaseNext: string;
    pillReleasePrev: string;
    ctaSpecs: string;
    cursorSpecs: string;
    gestureHint: string;
    dotAria: (title: string) => string;
  };
  home: {
    profileEyebrow: string;
    profileHeading: string;
    exploreEyebrow: string;
    exploreHeading: string;
    exploreSub: string;
    pageBadge: (code: string) => string;
    openPage: string;
    workflow: {
      eyebrow: string;
      heading: string;
      intro: string;
      cta: string;
      steps: {
        code: string;
        title: string;
        description: string;
        footnote: string;
      }[];
    };
    marqueeDragHint: string;
    portals: {
      page: PageId;
      code: string;
      title: string;
      description: string;
      highlight: string;
    }[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterAria: string;
    allLabel: (count: number) => string;
    prevBtn: string;
    nextBtn: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    testedCount: (count: number) => string;
    ctaSpecs: string;
    inspectAria: (title: string) => string;
    prevBtn: string;
    nextBtn: string;
  };
  academic: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterAria: string;
    tabs: {
      all: string;
      education: string;
      publications: string;
      organizations: string;
    };
    educationHeading: string;
    publicationsHeading: string;
    organizationsHeading: string;
    gpaPrefix: string;
    readPaper: string;
    prevBtn: string;
    nextBtn: string;
  };
  skills: {
    marqueeHeading: string;
    pauseLabel: string;
    playLabel: string;
    pauseAria: string;
    playAria: string;
    marqueeAria: string;
    marqueeItems: string[];
    eyebrow: string;
    heading: string;
    subtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    filterAria: string;
    allLabel: (count: number) => string;
    itemCount: (count: number) => string;
    noResults: (q: string) => string;
    resetSearch: string;
    contactEyebrow: string;
    contactHeading: string;
    contactCta: string;
    emailCardLabel: string;
    copiedSuccess: string;
    whatsappCardLabel: string;
    locationCardLabel: string;
    prevBtn: string;
    homeBtn: string;
  };
  gallery: {
    heading: string;
    hint: string;
    addPhoto: string;
    replacePhoto: string;
    enlargePhoto: string;
    readySlot: string;
    cursorUpload: string;
    cursorEnlarge: string;
    closeLightboxAria: string;
    addPhotoAria: (title: string, section: string) => string;
    replacePhotoAria: (title: string) => string;
    resetPhotoAria: (title: string) => string;
    enlargePhotoAria: (title: string) => string;
  };
  modal: {
    closeAria: string;
    archHeading: string;
    specsHeading: string;
    outputLabel: string;
    closeBtn: string;
  };
  footer: {
    heading: string;
    ctaWhatsapp: string;
    orEmail: string;
    copyBtn: string;
    copiedBtn: string;
    exploreLabel: string;
    connectLabel: string;
  };
}

export const uiTextByLang: Record<Language, UIText> = {
  id: {
    skipToContent: 'Lewati ke konten utama',
    navMainAria: 'Utama',
    navQuickAria: 'Navigasi Cepat Halaman',
    printLabel: 'Unduh CV',
    themeLight: 'Terang',
    themeDark: 'Gelap',
    themeStatusDark: 'Saat ini tema gelap',
    themeStatusLight: 'Saat ini tema terang',
    themePinned: 'disematkan',
    themeSystem: 'mengikuti sistem',
    cursorHome: 'Beranda',
    cursorPrint: 'Unduh PDF',
    cursorTheme: 'Tema',
    cursorChatWa: 'Chat WA ↗',
    cursorEmailCopy: 'Salin Email',
    cursorCopied: 'Tersalin ✓',
    cursorOpen: 'Buka →',
    cursorView: 'Lihat',
    copiedAnnouncement: (label) => `${label} berhasil disalin ke papan klip.`,
    copyFailedAnnouncement: (label) => `Gagal menyalin ${label}.`,
    navAnnouncement: (label) => `Berpindah ke halaman ${label}.`,
    preloader: {
      badge: 'Portfolio 2026',
      subtitle: 'Embedded Systems & Renewable Energy R&D',
      loading: 'MEMUAT PORTOFOLIO',
    },
    curtain: {
      pagePrefix: 'HALAMAN',
    },
    routes: {
      beranda: {
        label: 'Beranda',
        pageTitle: 'Beranda | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Profil Eksekutif & Ringkasan Karya',
      },
      pengalaman: {
        label: 'Pengalaman',
        pageTitle: 'Pengalaman Kerja | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Rekam Jejak Industri & Dokumentasi Kegiatan',
      },
      proyek: {
        label: 'Produk R&D',
        pageTitle: 'Produk & Prototipe R&D | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Instrumen Pemantauan Lingkungan & Prototipe Sistem Tertanam',
      },
      akademik: {
        label: 'Akademik',
        pageTitle: 'Pendidikan, Publikasi & Lab | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Pendidikan, Jurnal Ilmiah & Organisasi Riset',
      },
      keahlian: {
        label: 'Keahlian',
        pageTitle: 'Keahlian & Kontak | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Matriks Kompetensi Teknis & Kolaborasi',
      },
    },
    hero: {
      roleLeft: 'Embedded Systems & IoT R&D',
      roleRight: 'Magister Teknik Elektro',
      cursorEmbedded: 'Embedded R&D',
      cursorEnergy: 'Energi Terbarukan',
      cursorZoomPhoto: 'Perbesar Foto',
      zoomPhotoLabel: 'Perbesar Foto',
      zoomPhotoAria: 'Perbesar foto potret Firas Maulana Lasidi',
      modeEmbedded: 'Embedded R&D',
      modeEnergy: 'Energi Terbarukan',
      modeSwitcherAria: 'Pilih fokus keahlian',
      subtitleEmbedded:
        'Merancang perangkat keras elektronika, PCB kustom, dan firmware sistem tertanam berpresisi tinggi untuk instrumen pemantauan kualitas udara seperti AURA+, HVAS, New AQMS, dan Personal Air Pump.',
      subtitleEnergy:
        'Lulusan Magister (S2) Teknik Elektro spesialisasi Energi Terbarukan — riset tesis dan jurnal optimasi MPPT fotovoltaik berbasis AI (Hybrid BO-DRL) serta simulasi sistem energi PVSyst.',
      ctaExperience: 'Lihat Pengalaman & Foto',
      ctaWhatsApp: 'Chat WhatsApp',
      emailCopied: 'Email Tersalin!',
      tapToZoomHint: 'Ketuk foto untuk memperbesar',
      closePhotoAria: 'Tutup pratinjau foto',
      emblemRingText: 'EMBEDDED R&D • RENEWABLE ENERGY • TELKOM UNIV • ',
      emblemAria: 'Buka halaman produk R&D unggulan',
      badgesEmbedded: [
        { label: 'AURA+ (AQMS PM)', sublabel: 'Sensor Debu, Cuaca & Cloud', page: 'proyek' },
        { label: 'HVAS & Flow Recorder', sublabel: 'Custom PCB & Firmware', page: 'proyek' },
        { label: 'New AQMS & Air Pump', sublabel: 'Layar Sentuh, PID & OTA', page: 'proyek' },
        { label: '2 Tahun R&D Industri', sublabel: 'PT Artium Multikarya', page: 'pengalaman' },
      ],
      badgesEnergy: [
        { label: 'Magister S2 (IPK 3.60)', sublabel: 'Energi Terbarukan — Tel-U', page: 'akademik' },
        { label: 'Tesis Hybrid BO-DRL', sublabel: 'Optimasi AI MPPT Sistem PV', page: 'akademik' },
        { label: 'Publikasi Jurnal Emitor', sublabel: 'Vol. 26 No. 2 (Juli 2026)', page: 'akademik' },
        { label: 'Simulasi PVSyst & Daya', sublabel: 'Sistem Fotovoltaik Dinamis', page: 'keahlian' },
      ],
    },
    deck: {
      ariaLabel: 'Kartu interaktif proyek unggulan',
      prevAria: 'Proyek sebelumnya',
      nextAria: 'Proyek berikutnya',
      cursorDragInspect: 'Tarik / Bedah',
      cursorDragMove: 'Geser Kiri/Kanan',
      cursorReleaseNext: 'Lepas: Berikutnya →',
      cursorReleasePrev: '← Lepas: Sebelumnya',
      cursorSelectCard: 'Pilih Kartu',
      pillReleaseNext: 'Lepas → Berikutnya',
      pillReleasePrev: '← Sebelumnya',
      ctaSpecs: 'Detail Teknis',
      cursorSpecs: 'Bedah →',
      gestureHint: 'Geser kartu untuk ganti • Klik untuk detail',
      dotAria: (title) => `Tampilkan kartu ${title}`,
    },
    home: {
      profileEyebrow: 'Profil Profesional',
      profileHeading: 'Rekayasa Sistem Tertanam & Riset Energi Terbarukan',
      exploreEyebrow: 'Eksplorasi Halaman',
      exploreHeading: 'Pilih Bagian yang Ingin Anda Telusuri',
      exploreSub:
        'Setiap bagian dipisahkan dalam halaman khusus agar nyaman dibaca, lapang, dan tetap interaktif.',
      pageBadge: (code) => `HALAMAN ${code}`,
      openPage: 'Buka Halaman',
      workflow: {
        eyebrow: 'Fokus & Bidang Keahlian',
        heading: 'Menyatukan Energi Terbarukan dan Rekayasa Sistem Tertanam',
        intro:
          'Memadukan latar belakang Magister (S2) Energi Terbarukan dengan pengalaman 2 tahun di R&D perangkat elektronik dan IoT untuk menghadirkan solusi teknologi yang andal dan mudah diterapkan.',
        cta: 'Lihat Produk R&D',
        steps: [
          {
            code: '01',
            title: 'Sistem Energi Terbarukan & Kelistrikan',
            description:
              'Melakukan simulasi perencanaan sistem panel surya (PVSyst), riset tesis S2 untuk mengoptimalkan efisiensi daya fotovoltaik (MPPT) di kondisi cuaca berubah-ubah, serta pengalaman kerja praktek distribusi listrik di PT PLN.',
            footnote: 'S2 Energi Terbarukan • PVSyst • Kelistrikan',
          },
          {
            code: '02',
            title: 'Perancangan Perangkat Keras & PCB Kustom',
            description:
              'Merancang rangkaian elektronika, skematik, tata letak PCB kustom, sistem manajemen daya baterai, hingga perakitan dan pengujian prototipe instrumen pemantauan lingkungan.',
            footnote: 'Desain PCB • Manajemen Daya • Prototipe',
          },
          {
            code: '03',
            title: 'Perangkat Lunak Tertanam, Antarmuka & IoT',
            description:
              'Mengembangkan perangkat lunak tertanam untuk kendali aliran udara otomatis, tampilan layar sentuh yang ramah pengguna, pencatatan data otomatis, konektivitas cloud, dan pembaruan nirkabel.',
            footnote: 'Firmware • Layar Sentuh • Cloud & Mobile',
          },
        ],
      },
      marqueeDragHint: 'Geser strip untuk menjelajah',
      portals: [
        {
          page: 'pengalaman',
          code: '02',
          title: 'Pengalaman Kerja & Foto',
          description:
            'PT Artium Multikarya Indonesia (R&D Staff), PT PLN (Persero) UP3 Bandung, & Wirausaha Mandiri — lengkap dengan galeri dokumentasi kegiatan.',
          highlight: '3 Pengalaman • 7 Foto Dokumentasi',
        },
        {
          page: 'proyek',
          code: '03',
          title: 'Produk & Prototipe R&D',
          description:
            'Bedah arsitektur AURA+ (AQMS PM), HVAS Digital Flow Recorder (DFR25-A0), Prototipe New AQMS, dan Prototipe Personal Air Pump (PID/OTA).',
          highlight: '4 Produk & Prototipe • Spesifikasi Lengkap',
        },
        {
          page: 'akademik',
          code: '04',
          title: 'Pendidikan, Publikasi & Lab',
          description:
            'S2 Energi Terbarukan (IPK 3.60) & S1 Sistem Tertanam Universitas Telkom, publikasi Emitor & Serambi Engineering, serta Lab Sensor & APTRG.',
          highlight: '2 Jurnal Ilmiah • 2 Laboratorium Riset',
        },
        {
          page: 'keahlian',
          code: '05',
          title: 'Matriks Keahlian & Kontak',
          description:
            'Telusuri 6 modul kompetensi interaktif (Energi Terbarukan, Embedded Systems, PCB EasyEDA, PID/MPC/AI, CAD/3D/CNC) dan kanal kolaborasi langsung.',
          highlight: '6 Modul Kompetensi • Pencarian Instan',
        },
      ],
    },
    experience: {
      eyebrow: 'Halaman 02 — Pengalaman Kerja Profesional',
      heading: 'Rekam Jejak & Dokumentasi',
      subtitle:
        'Pengalaman R&D sistem tertanam, kerja praktek kelistrikan di PT PLN, dan jasa kreatif visual — dilengkapi dokumentasi foto kegiatan.',
      filterAria: 'Filter perusahaan',
      allLabel: (count) => `Semua (${count})`,
      prevBtn: 'Kembali ke Beranda',
      nextBtn: 'Lanjut: Produk R&D',
    },
    projects: {
      eyebrow: 'Halaman 03 — Produk & Prototipe R&D',
      heading: 'Instrumen & Prototipe Hardware',
      subtitle:
        'Klik pada kartu untuk membedah spesifikasi perangkat keras, arsitektur firmware, protokol telemetri, dan fitur kendali masing-masing instrumen.',
      testedCount: (count) => `${count} Sistem R&D`,
      ctaSpecs: 'Spesifikasi',
      inspectAria: (title) => `Bedah arsitektur ${title}`,
      prevBtn: 'Pengalaman Kerja',
      nextBtn: 'Lanjut: Akademik & Riset',
    },
    academic: {
      eyebrow: 'Halaman 04 — Akademik, Publikasi & Laboratorium',
      heading: 'Pendidikan, Jurnal & Riset',
      subtitle:
        'Riwayat pendidikan S2 & S1 Teknik Elektro Universitas Telkom, publikasi jurnal ilmiah terakreditasi, serta kontribusi di laboratorium riset.',
      filterAria: 'Filter bagian akademik',
      tabs: {
        all: 'Semua',
        education: 'Pendidikan (3)',
        publications: 'Publikasi Jurnal (3)',
        organizations: 'Laboratorium & Riset (2)',
      },
      educationHeading: 'Pendidikan Formal',
      publicationsHeading: 'Publikasi Jurnal Ilmiah',
      organizationsHeading: 'Laboratorium & Kelompok Riset',
      gpaPrefix: 'IPK',
      readPaper: 'Baca Jurnal',
      prevBtn: 'Produk R&D',
      nextBtn: 'Lanjut: Keahlian & Kontak',
    },
    skills: {
      marqueeHeading: 'Ringkasan Teknologi & Sistem Teruji',
      pauseLabel: 'Jeda',
      playLabel: 'Putar',
      pauseAria: 'Jeda animasi teks berjalan',
      playAria: 'Lanjutkan animasi teks berjalan',
      marqueeAria: 'Daftar keahlian utama',
      marqueeItems: [
        'AURA+ (AQMS PM & Weather Station)',
        'HVAS Digital Flow Recorder (DFR25-A0)',
        'Prototipe New AQMS',
        'Prototipe Personal Air Pump (PID)',
        'LVGL Embedded GUI',
        'PCB Design',
        'Encrypted Wi-Fi / BLE OTA',
        'Computer Vision',
      ],
      eyebrow: 'Halaman 05 — Matriks Keahlian & Kontak',
      heading: 'Kompetensi & Kolaborasi',
      subtitle:
        'Cari keahlian spesifik, saring berdasarkan disiplin rekayasa, atau hubungi saya langsung untuk peluang R&D dan riset.',
      searchLabel: 'Cari keahlian atau komponen perangkat keras',
      searchPlaceholder: 'Cari: MPPT, FreeRTOS, PID, PCB...',
      filterAria: 'Filter kategori keahlian',
      allLabel: (count) => `Semua (${count})`,
      itemCount: (count) => `${count} item`,
      noResults: (q) => `Tidak ditemukan keahlian yang cocok dengan kata kunci “${q}”.`,
      resetSearch: 'Reset filter pencarian',
      contactEyebrow: 'Hubungi Saya',
      contactHeading: 'Siap berdiskusi untuk proyek Embedded Systems, IoT, atau Energi Terbarukan?',
      contactCta: 'Kirim Email Sekarang',
      emailCardLabel: 'Email',
      copiedSuccess: 'Berhasil Disalin!',
      whatsappCardLabel: 'WhatsApp Chat',
      locationCardLabel: 'Domisili',
      prevBtn: 'Akademik & Riset',
      homeBtn: 'Kembali ke Beranda',
    },
    gallery: {
      heading: 'Dokumentasi Kegiatan',
      hint: 'Klik foto untuk memperbesar',
      addPhoto: 'Tambah Foto',
      replacePhoto: 'Ganti',
      enlargePhoto: 'Perbesar',
      readySlot: 'Template Siap Isi',
      cursorUpload: 'Unggah Foto',
      cursorEnlarge: 'Perbesar',
      closeLightboxAria: 'Tutup pratinjau foto',
      addPhotoAria: (title, section) => `Pilih foto pratinjau untuk ${title} (${section})`,
      replacePhotoAria: (title) => `Ganti foto untuk ${title}`,
      resetPhotoAria: (title) => `Reset pratinjau foto ${title}`,
      enlargePhotoAria: (title) => `Perbesar foto ${title}`,
    },
    modal: {
      closeAria: 'Tutup dialog spesifikasi',
      archHeading: 'Arsitektur Teknis & Implementasi R&D',
      specsHeading: 'Spesifikasi Perangkat Keras & Modul',
      outputLabel: 'OUTPUT & VALIDASI:',
      closeBtn: 'Tutup Spesifikasi',
    },
    footer: {
      heading: 'Tertarik berkolaborasi di riset atau proyek Embedded Systems & Energi Terbarukan?',
      ctaWhatsapp: 'Diskusi via WhatsApp',
      orEmail: 'atau email',
      copyBtn: 'Salin',
      copiedBtn: 'Tersalin',
      exploreLabel: 'NAVIGASI',
      connectLabel: 'KONTAK',
    },
  },

  en: {
    skipToContent: 'Skip to main content',
    navMainAria: 'Primary',
    navQuickAria: 'Quick Page Navigation',
    printLabel: 'Download CV',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeStatusDark: 'Currently dark theme',
    themeStatusLight: 'Currently light theme',
    themePinned: 'pinned',
    themeSystem: 'following system',
    cursorHome: 'Home',
    cursorPrint: 'Download PDF',
    cursorTheme: 'Theme',
    cursorChatWa: 'WhatsApp ↗',
    cursorEmailCopy: 'Copy Email',
    cursorCopied: 'Copied ✓',
    cursorOpen: 'Open →',
    cursorView: 'View',
    copiedAnnouncement: (label) => `${label} copied to clipboard.`,
    copyFailedAnnouncement: (label) => `Failed to copy ${label}.`,
    navAnnouncement: (label) => `Navigated to ${label} page.`,
    preloader: {
      badge: 'Portfolio 2026',
      subtitle: 'Embedded Systems & Renewable Energy R&D',
      loading: 'LOADING PORTFOLIO',
    },
    curtain: {
      pagePrefix: 'PAGE',
    },
    routes: {
      beranda: {
        label: 'Home',
        pageTitle: 'Home | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Executive Profile & Highlights',
      },
      pengalaman: {
        label: 'Experience',
        pageTitle: 'Work Experience | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Industry R&D Track Record & Field Documentation',
      },
      proyek: {
        label: 'R&D Products',
        pageTitle: 'R&D Products & Prototypes | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Environmental Monitoring Instruments & Embedded Prototypes',
      },
      akademik: {
        label: 'Academic',
        pageTitle: 'Education, Publications & Labs | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Academic Background, Journal Papers & Research Labs',
      },
      keahlian: {
        label: 'Skills',
        pageTitle: 'Skills & Contact | Firas Maulana Lasidi, S.T., M.T.',
        subtitle: 'Technical Competencies & Collaboration',
      },
    },
    hero: {
      roleLeft: 'Embedded Systems & IoT R&D',
      roleRight: 'M.Eng. in Electrical Engineering',
      cursorEmbedded: 'Embedded R&D',
      cursorEnergy: 'Renewable Energy',
      cursorZoomPhoto: 'Enlarge Photo',
      zoomPhotoLabel: 'Enlarge Photo',
      zoomPhotoAria: 'Enlarge portrait photo of Firas Maulana Lasidi',
      modeEmbedded: 'Embedded R&D',
      modeEnergy: 'Renewable Energy',
      modeSwitcherAria: 'Choose engineering focus',
      subtitleEmbedded:
        'Designing high-precision electronics hardware, custom PCBs, and embedded firmware for environmental monitoring instruments including AURA+, HVAS, New AQMS, and Personal Air Pump.',
      subtitleEnergy:
        'Master of Electrical Engineering specializing in Renewable Energy — Master’s thesis & journal research on AI-driven photovoltaic MPPT optimization (Hybrid BO-DRL) and PVSyst modeling.',
      ctaExperience: 'View Experience & Photos',
      ctaWhatsApp: 'WhatsApp Chat',
      emailCopied: 'Email Copied!',
      tapToZoomHint: 'Tap photo to enlarge',
      closePhotoAria: 'Close photo preview',
      emblemRingText: 'EMBEDDED R&D • RENEWABLE ENERGY • TELKOM UNIV • ',
      emblemAria: 'Open flagship R&D products page',
      badgesEmbedded: [
        { label: 'AURA+ (AQMS PM)', sublabel: 'Particulate, Weather & Cloud', page: 'proyek' },
        { label: 'HVAS & Flow Recorder', sublabel: 'Custom PCB & Firmware', page: 'proyek' },
        { label: 'New AQMS & Air Pump', sublabel: 'Touchscreen UI, PID & OTA', page: 'proyek' },
        { label: '2 Years Industry R&D', sublabel: 'PT Artium Multikarya', page: 'pengalaman' },
      ],
      badgesEnergy: [
        { label: 'M.Eng. (GPA 3.60)', sublabel: 'Renewable Energy — Telkom Univ.', page: 'akademik' },
        { label: 'Hybrid BO-DRL Thesis', sublabel: 'AI-Enhanced PV MPPT', page: 'akademik' },
        { label: 'Emitor Journal Paper', sublabel: 'Vol. 26 No. 2 (July 2026)', page: 'akademik' },
        { label: 'PVSyst & Power Systems', sublabel: 'Dynamic Photovoltaic Modeling', page: 'keahlian' },
      ],
    },
    deck: {
      ariaLabel: 'Interactive featured projects deck',
      prevAria: 'Previous project',
      nextAria: 'Next project',
      cursorDragInspect: 'Drag / Inspect',
      cursorDragMove: 'Swipe Left/Right',
      cursorReleaseNext: 'Release: Next →',
      cursorReleasePrev: '← Release: Prev',
      cursorSelectCard: 'Select Card',
      pillReleaseNext: 'Release → Next',
      pillReleasePrev: '← Previous',
      ctaSpecs: 'Tech Specs',
      cursorSpecs: 'Inspect →',
      gestureHint: 'Swipe card to switch • Click for specs',
      dotAria: (title) => `Show card ${title}`,
    },
    home: {
      profileEyebrow: 'Professional Profile',
      profileHeading: 'Embedded Systems Engineering & Renewable Energy Research',
      exploreEyebrow: 'Explore Chapters',
      exploreHeading: 'Choose a Section to Explore',
      exploreSub:
        'Each section lives on its own focused page for effortless reading and smooth interactive browsing.',
      pageBadge: (code) => `PAGE ${code}`,
      openPage: 'Open Page',
      workflow: {
        eyebrow: 'Core Focus & Expertise',
        heading: 'Combining Renewable Energy with Embedded Systems Engineering',
        intro:
          'Blending a Master’s background in Renewable Energy with 2 years of industrial electronics and IoT R&D experience to build reliable, practical, and energy-efficient solutions.',
        cta: 'View R&D Products',
        steps: [
          {
            code: '01',
            title: 'Renewable Energy & Power Systems',
            description:
              'Conducting solar photovoltaic system simulations (PVSyst), Master’s thesis research to optimize PV power efficiency (MPPT) under dynamic weather conditions, alongside power distribution fieldwork at PT PLN.',
            footnote: 'M.Eng. Renewable Energy • PVSyst • Power Systems',
          },
          {
            code: '02',
            title: 'Electronic Hardware & Custom PCB Design',
            description:
              'Designing electronic circuits, schematics, custom PCB layouts, battery power management, and assembling functional environmental monitoring hardware prototypes.',
            footnote: 'PCB Design • Power Management • Prototyping',
          },
          {
            code: '03',
            title: 'Embedded Software, User Interface & IoT',
            description:
              'Developing embedded software for automatic airflow control, intuitive touchscreen displays, automated data logging, cloud connectivity, and wireless software updates.',
            footnote: 'Firmware • Touchscreen UI • Cloud & Mobile',
          },
        ],
      },
      marqueeDragHint: 'Drag strip to explore',
      portals: [
        {
          page: 'pengalaman',
          code: '02',
          title: 'Work Experience & Photos',
          description:
            'PT Artium Multikarya Indonesia (R&D Staff), PT PLN (Persero) UP3 Bandung, & Independent Studio — complete with activity photo slots.',
          highlight: '3 Roles • 7 Activity Photos',
        },
        {
          page: 'proyek',
          code: '03',
          title: 'R&D Products & Prototypes',
          description:
            'Inspect AURA+ (AQMS PM), HVAS Digital Flow Recorder (DFR25-A0), New AQMS Prototype, and Closed-Loop PID Personal Air Pump Prototype.',
          highlight: '4 Products & Prototypes • Full Architecture',
        },
        {
          page: 'akademik',
          code: '04',
          title: 'Education, Publications & Labs',
          description:
            'M.Eng. in Renewable Energy (GPA 3.60) & B.Eng. in Embedded Systems at Telkom University, Emitor & Serambi Engineering papers, plus research labs.',
          highlight: '2 Journal Papers • 2 Research Labs',
        },
        {
          page: 'keahlian',
          code: '05',
          title: 'Skills Matrix & Contact',
          description:
            'Explore 6 interactive competency modules (Renewable Energy, Embedded Systems, EasyEDA PCB, PID/MPC/AI, CAD/3D/CNC) and direct contact channels.',
          highlight: '6 Skill Modules • Instant Search',
        },
      ],
    },
    experience: {
      eyebrow: 'Page 02 — Professional Work Experience',
      heading: 'Career Track & Documentation',
      subtitle:
        'Industry embedded R&D, power distribution internship at PT PLN, and digital creative work — featuring real field documentation photos.',
      filterAria: 'Filter by organization',
      allLabel: (count) => `All (${count})`,
      prevBtn: 'Back to Home',
      nextBtn: 'Next: R&D Products',
    },
    projects: {
      eyebrow: 'Page 03 — R&D Products & Prototypes',
      heading: 'Instruments & Hardware Prototypes',
      subtitle:
        'Click any card to inspect its hardware specifications, firmware architecture, telemetry protocol, and closed-loop control design.',
      testedCount: (count) => `${count} R&D Systems`,
      ctaSpecs: 'Specifications',
      inspectAria: (title) => `Inspect architecture of ${title}`,
      prevBtn: 'Work Experience',
      nextBtn: 'Next: Academic & Labs',
    },
    academic: {
      eyebrow: 'Page 04 — Education, Publications & Labs',
      heading: 'Academic & Research Track',
      subtitle:
        'M.Eng. & B.Eng. in Electrical Engineering at Telkom University, peer-reviewed journal publications, and university research laboratory leadership.',
      filterAria: 'Filter academic sections',
      tabs: {
        all: 'All',
        education: 'Education (3)',
        publications: 'Journal Papers (3)',
        organizations: 'Research Labs (2)',
      },
      educationHeading: 'Formal Education',
      publicationsHeading: 'Scientific Journal Publications',
      organizationsHeading: 'Laboratories & Research Groups',
      gpaPrefix: 'GPA',
      readPaper: 'Read Paper',
      prevBtn: 'R&D Products',
      nextBtn: 'Next: Skills & Contact',
    },
    skills: {
      marqueeHeading: 'Core Technologies & Validated Systems',
      pauseLabel: 'Pause',
      playLabel: 'Play',
      pauseAria: 'Pause scrolling marquee animation',
      playAria: 'Resume scrolling marquee animation',
      marqueeAria: 'Core skills marquee list',
      marqueeItems: [
        'AURA+ (AQMS PM & Weather Station)',
        'HVAS Digital Flow Recorder (DFR25-A0)',
        'New AQMS Prototype',
        'Personal Air Pump Prototype (PID)',
        'LVGL Embedded GUI',
        'PCB Design',
        'Encrypted Wi-Fi / BLE OTA',
        'Computer Vision',
      ],
      eyebrow: 'Page 05 — Skills Matrix & Contact',
      heading: 'Competencies & Collaboration',
      subtitle:
        'Search specific skills, filter by engineering discipline, or reach out directly for R&D and research opportunities.',
      searchLabel: 'Search technical skills or engineering tools',
      searchPlaceholder: 'Search: MPPT, FreeRTOS, PID, PCB...',
      filterAria: 'Filter skill categories',
      allLabel: (count) => `All (${count})`,
      itemCount: (count) => `${count} items`,
      noResults: (q) => `No matching skills found for “${q}”.`,
      resetSearch: 'Reset search filter',
      contactEyebrow: 'Get in Touch',
      contactHeading:
        'Interested in collaborating on Embedded Systems, IoT, or Renewable Energy?',
      contactCta: 'Send Email Now',
      emailCardLabel: 'Email',
      copiedSuccess: 'Copied!',
      whatsappCardLabel: 'WhatsApp Chat',
      locationCardLabel: 'Location',
      prevBtn: 'Academic & Labs',
      homeBtn: 'Back to Home',
    },
    gallery: {
      heading: 'Activity Documentation',
      hint: 'Click any photo to enlarge',
      addPhoto: 'Add Photo',
      replacePhoto: 'Replace',
      enlargePhoto: 'Enlarge',
      readySlot: 'Photo Slot Ready',
      cursorUpload: 'Upload Photo',
      cursorEnlarge: 'Enlarge',
      closeLightboxAria: 'Close photo preview',
      addPhotoAria: (title, section) => `Choose preview photo for ${title} (${section})`,
      replacePhotoAria: (title) => `Replace photo for ${title}`,
      resetPhotoAria: (title) => `Reset preview photo for ${title}`,
      enlargePhotoAria: (title) => `Enlarge photo ${title}`,
    },
    modal: {
      closeAria: 'Close specifications dialog',
      archHeading: 'Technical Architecture & R&D Implementation',
      specsHeading: 'Hardware & Module Specifications',
      outputLabel: 'OUTPUT & VALIDATION:',
      closeBtn: 'Close Specifications',
    },
    footer: {
      heading: 'Looking to collaborate on Embedded Systems, IoT, or Renewable Energy R&D?',
      ctaWhatsapp: 'Chat on WhatsApp',
      orEmail: 'or email',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      exploreLabel: 'EXPLORE',
      connectLabel: 'CONNECT',
    },
  },
};
