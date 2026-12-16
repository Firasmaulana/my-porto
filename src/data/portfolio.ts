import { Language } from '../i18n/LanguageContext';

export interface ContactInfo {
  phone: string;
  whatsappUrl: string;
  email: string;
  location: string;
  linkedinLabel: string;
  linkedinUrl: string;
}

export interface StatHighlight {
  value: string;
  label: string;
  sublabel: string;
}

export interface ActivityPhotoSlot {
  id: string;
  slotCode: string;
  title: string;
  caption: string;
  suggestedPath: string;
  /**
   * Isi `imageUrl` dengan path gambar di dalam folder `public/` ketika foto sudah tersedia,
   * contoh: '/images/dokumentasi/artium-hvas-dfr25.jpg'.
   * Biarkan kosong ('') untuk menampilkan template pratinjau kosong.
   */
  imageUrl: string;
  aspectRatio?: '16/10' | '4/3';
}

export interface ProjectDetail {
  id: string;
  title: string;
  codeName: string;
  badge: string;
  summary: string;
  description: string;
  architectureHighlights: string[];
  hardwareSpecs: { label: string; value: string }[];
  techStack: string[];
  impact: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  type: 'fulltime' | 'internship' | 'freelance';
  highlights: {
    title?: string;
    description: string;
    tags?: string[];
  }[];
  activityPhotos: ActivityPhotoSlot[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  specialization?: string;
  gpa?: string;
  period: string;
  yudisium?: string;
  researchTitle?: string;
  researchType?: string;
  accuracyMetric?: string;
}

export interface PublicationItem {
  id: string;
  venue: string;
  role: string;
  title: string;
  date?: string;
  note?: string;
  tags: string[];
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: string;
  institution: string;
  points: string[];
  activityPhotos: ActivityPhotoSlot[];
}

export interface SkillCategory {
  id: string;
  category: string;
  code: string;
  description: string;
  skills: string[];
}

export interface PortfolioData {
  name: string;
  titles: string[];
  tagline: string;
  contact: ContactInfo;
  summary: string;
  stats: StatHighlight[];
  featuredProjects: ProjectDetail[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  publications: PublicationItem[];
  organizations: OrganizationItem[];
  skillCategories: SkillCategory[];
}

const portfolioId: PortfolioData = {
  name: 'FIRAS MAULANA LASIDI, S.T., M.T.',
  titles: [
    'Embedded Systems & IoT R&D Engineer',
    'Magister Teknik Elektro (Spesialisasi Energi Terbarukan)',
  ],
  tagline:
    'Merancang, mengembangkan, dan menguji instrumen pemantauan lingkungan berpresisi tinggi serta optimasi sistem energi terbarukan berbasis kecerdasan buatan.',
  contact: {
    phone: '+628112000137',
    whatsappUrl:
      'https://wa.me/628112000137?text=Halo%20Firas%2C%20saya%20tertarik%20untuk%20berdiskusi%20mengenai%20portofolio%20Anda.',
    email: 'Firas.maulana29@gmail.com',
    location: 'Tarogong Kaler, Kabupaten Garut, 44151',
    linkedinLabel: 'www.linkedin.com/in/firasmaulana21',
    linkedinUrl: 'https://www.linkedin.com/in/firasmaulana21',
  },
  summary:
    'Lulusan Sarjana (S1) Teknik Elektro dengan spesialisasi Sistem Tertanam (Embedded Systems) dan Magister (S2) Teknik Elektro dengan spesialisasi Energi Terbarukan (Renewable Energy), serta Insinyur R&D Sistem Tertanam, Elektronika, dan IoT dengan pengalaman profesional selama 2 tahun dalam merancang, mengembangkan, dan menguji instrumen pemantauan lingkungan berpresisi tinggi. Menguasai arsitektur mikrokontroler 32-bit, pengembangan firmware menggunakan C++17 dan FreeRTOS pada PlatformIO, perancangan skematik dan tata letak PCB kustom (EasyEDA), serta penerapan algoritma kendali lanjut (PID, MPC), Machine Learning, dan PLC. Berpengalaman dalam pengembangan teknis perangkat keras dan firmware untuk unit High Volume Air Sampler (HVAS) dan Air Quality Monitoring System (AQMS) tersertifikasi KLH, serta riset optimasi Maximum Power Point Tracking (MPPT) pada sistem fotovoltaik berbasis kecerdasan buatan dan simulasi sistem energi menggunakan PVSyst.',
  stats: [
    {
      value: '2 Tahun',
      label: 'Pengalaman Kerja Profesional',
      sublabel: 'R&D Embedded Systems, Elektronika & IoT',
    },
    {
      value: '3.60 / 4.00',
      label: 'IPK Magister (S2) Teknik Elektro',
      sublabel: 'Spesialisasi Energi Terbarukan — Universitas Telkom',
    },
    {
      value: '3.49 / 4.00',
      label: 'IPK Sarjana (S1) Teknik Elektro',
      sublabel: 'Spesialisasi Sistem Tertanam — Universitas Telkom',
    },
  ],
  featuredProjects: [
    {
      id: 'aqms-klh',
      title: 'Air Quality Monitoring System (AQMS) & AirScanner Pro',
      codeName: 'SYS-AQMS-KLH25',
      badge: 'Tersertifikasi KLH (Agustus 2025)',
      summary:
        'Sistem elektronika, integrasi modul multi-gas, pelacakan GPS, manajemen daya baterai, dan telemetri MQTT untuk AirScanner Pro & Portable AQMS.',
      description:
        'Merancang sistem elektronika, integrasi modul multi-gas, pelacakan lokasi GPS, manajemen daya baterai presisi, serta komunikasi telemetri MQTT pada perangkat pemantauan kualitas udara (termasuk unit AirScanner Pro dan Portable AQMS) yang telah lulus uji sertifikasi konektivitas Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
      architectureHighlights: [
        'Pengembangan firmware pada mikrokontroler 32-bit menggunakan antarmuka grafis LVGL.',
        'Integrasi modul multi-gas, sensor partikulat optik laser (PM1, PM2.5, PM10, TSP), dan sensor lingkungan (suhu, kelembapan & tekanan) pada Portable Weather Station (AWS).',
        'Komunikasi telemetri MQTT real-time dengan pelacakan lokasi GPS, manajemen daya baterai presisi, serta pemantauan arus & daya terintegrasi.',
        'Lulus uji sertifikasi konektivitas Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
      ],
      hardwareSpecs: [
        { label: 'Core MCU', value: '32-bit Dual-Core Microcontroller' },
        { label: 'RTOS & GUI', value: 'FreeRTOS + LVGL GUI (C++17)' },
        { label: 'Sensors', value: 'Multi-gas, Laser PM (1/2.5/10/TSP), Env.' },
        { label: 'Power & Telemetry', value: 'Battery Fuel Gauge, PMIC, MQTT, GPS' },
      ],
      techStack: ['32-bit MCU', 'C++17', 'FreeRTOS', 'LVGL GUI', 'MQTT', 'Power Management', 'Multi-Gas'],
      impact: 'Lulus Uji Sertifikasi Konektivitas Resmi KLH RI (Agustus 2025).',
    },
    {
      id: 'dfr25-hvas',
      title: 'Digital Flow Recorder (DFR25-A0) & High Volume Air Sampler (HVAS)',
      codeName: 'HW-DFR25-HVAS',
      badge: 'Instrumen HVAS & Custom PCB',
      summary:
        'Perancangan perangkat keras elektronika, desain skematik & layout PCB kustom, serta pemrograman firmware Digital Flow Recorder pada unit HVAS.',
      description:
        'Merancang perangkat keras elektronika, membuat desain skematik dan tata letak PCB kustom, serta memprogram firmware untuk instrumen Digital Flow Recorder (DFR25-A0) pada unit High Volume Air Sampler (HVAS).',
      architectureHighlights: [
        'Desain skematik dan tata letak PCB kustom menggunakan EasyEDA serta perakitan prototipe komponen SMD.',
        'Integrasi sensor aliran tekanan diferensial presisi tinggi untuk pencatatan laju aliran udara digital.',
        'Pemrograman firmware real-time dan kalibrasi pembacaan sensor aliran serta pencatatan waktu nyata (RTC) presisi tinggi.',
        'Debugging perangkat keras dan firmware serta kolaborasi lintas divisi mekanikal (CAD/3D Printing) dan perakitan.',
      ],
      hardwareSpecs: [
        { label: 'Instrument ID', value: 'Digital Flow Recorder (DFR25-A0) & HVAS' },
        { label: 'Flow Sensing', value: 'Differential Pressure Airflow Sensor' },
        { label: 'Timekeeping', value: 'High-Precision Industrial RTC' },
        { label: 'PCB & Assembly', value: 'Custom PCB Layout (EasyEDA) & SMD' },
      ],
      techStack: ['Embedded C++', 'EasyEDA PCB', 'Airflow Sensing', 'Industrial RTC', 'SMD Prototyping', 'GitHub Actions'],
      impact: 'Instrumen Digital Flow Recorder (DFR25-A0) terintegrasi penuh pada unit HVAS.',
    },
    {
      id: 'personal-air-pump',
      title: 'Rekayasa Instrumen Personal Air Pump Presisi Tinggi',
      codeName: 'CTRL-PUMP-PID',
      badge: 'Closed-Loop PID + Encrypted OTA',
      summary:
        'Sistem kendali aliran udara closed-loop berbasis PID, akuisisi sinyal analog 16-bit presisi tinggi, indikator peringatan audio, dan Wi-Fi/BLE OTA terenkripsi.',
      description:
        'Mengembangkan sistem kendali aliran udara closed-loop berbasis algoritma PID, pembacaan sensor analog presisi tinggi menggunakan ADC 16-bit eksternal, sistem indikator peringatan audio terintegrasi, desain PCB pengisian daya kustom, serta fitur pembaruan firmware nirkabel (Wi-Fi/BLE OTA) terenkripsi.',
      architectureHighlights: [
        'Algoritma kendali aliran udara closed-loop berbasis PID untuk menjaga kestabilan laju aliran hisap.',
        'Pembacaan sensor analog presisi tinggi menggunakan ADC eksternal 16-bit dan modul pemantauan daya.',
        'Sistem indikator peringatan audio terintegrasi serta perancangan PCB pengisian daya baterai kustom.',
        'Fitur pembaruan firmware nirkabel (Wi-Fi/BLE Over-The-Air) terenkripsi dan automasi rilis kode melalui GitHub Actions.',
      ],
      hardwareSpecs: [
        { label: 'Control Loop', value: 'Closed-Loop PID Algorithm' },
        { label: 'Analog Front-End', value: 'High-Precision 16-bit External ADC' },
        { label: 'Audio & Power', value: 'Audio Alert Codec + Custom Charger PCB' },
        { label: 'Firmware Update', value: 'Encrypted Wi-Fi / BLE OTA' },
      ],
      techStack: ['PID Control', '16-bit Precision ADC', 'Audio Alert System', 'Encrypted OTA', 'BLE / Wi-Fi', 'GitHub Actions'],
      impact: 'Kendali aliran presisi tinggi dengan dukungan pembaruan firmware nirkabel terenkripsi.',
    },
    {
      id: 'hybrid-bo-drl-mppt',
      title: 'Hybrid Bayesian Optimization & Deep Reinforcement Learning MPPT',
      codeName: 'RE-PV-MPPT26',
      badge: 'Emitor: Jurnal Teknik Elektro (Juli 2026)',
      summary:
        'Optimasi cerdas pelacakan titik daya maksimum (MPPT) pada sistem fotovoltaik (PV) di bawah kondisi lingkungan dinamis.',
      description:
        'Riset Tesis Magister (S2) Teknik Elektro Spesialisasi Energi Terbarukan Universitas Telkom dan publikasi jurnal ilmiah pada Emitor: Jurnal Teknik Elektro — Vol. 26, No. 2 (Juli 2026) mengenai penggabungan Bayesian Optimization (BO) dan Deep Reinforcement Learning (DRL) untuk meningkatkan kinerja MPPT pada sistem PV.',
      architectureHighlights: [
        'Kombinasi Bayesian Optimization (BO) dan Deep Reinforcement Learning (DRL) untuk pelacakan titik daya maksimum (MPPT) sistem fotovoltaik.',
        'Tanggap cepat terhadap perubahan iradiasi dinamis dan kondisi bayangan parsial (partial shading).',
        'Integrasi simulasi sistem energi menggunakan PVSyst serta pipeline Machine Learning dari data processing hingga deployment.',
        'Dipublikasikan pada Emitor: Jurnal Teknik Elektro — Vol. 26, No. 2 (Juli 2026).',
      ],
      hardwareSpecs: [
        { label: 'Specialization', value: 'Energi Terbarukan (Renewable Energy)' },
        { label: 'Algorithm', value: 'Hybrid Bayesian Optimization + DRL' },
        { label: 'Simulation & Power', value: 'PVSyst & Dynamic MPPT PV Control' },
        { label: 'Journal Venue', value: 'Emitor: Jurnal Teknik Elektro Vol. 26 No. 2' },
      ],
      techStack: ['Renewable Energy', 'MPPT PV', 'Bayesian Optimization', 'Deep Reinforcement Learning', 'PVSyst'],
      impact: 'Tesis Magister Energi Terbarukan (IPK 3.60) & Publikasi Emitor Vol. 26 No. 2 (Juli 2026).',
    },
  ],
  experiences: [
    {
      id: 'exp-artium',
      company: 'PT Artium Multikarya Indonesia',
      role: 'Research & Development (R&D) Staff — Embedded Systems & Electronics',
      period: '2024 – Sekarang (2 Tahun)',
      type: 'fulltime',
      highlights: [
        {
          title: 'Pengembangan Digital Flow Recorder (DFR25-A0) & HVAS',
          description:
            'Merancang perangkat keras elektronika, membuat desain skematik dan tata letak PCB kustom, serta memprogram firmware untuk instrumen Digital Flow Recorder pada unit High Volume Air Sampler (HVAS).',
          tags: ['DFR25-A0', 'HVAS', 'Custom PCB (EasyEDA)', 'Embedded Firmware'],
        },
        {
          title: 'Pengembangan Air Quality Monitoring System (AQMS)',
          description:
            'Merancang sistem elektronika, integrasi modul multi-gas, pelacakan lokasi GPS, manajemen daya baterai presisi, serta komunikasi telemetri MQTT pada perangkat pemantauan kualitas udara (termasuk unit AirScanner Pro dan Portable AQMS) yang telah lulus uji sertifikasi konektivitas Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
          tags: ['AQMS', 'Sertifikasi KLH', 'Multi-Gas', 'MQTT', 'Battery Management', 'GPS'],
        },
        {
          title: 'Rekayasa Instrumen Personal Air Pump',
          description:
            'Mengembangkan sistem kendali aliran udara closed-loop berbasis algoritma PID, pembacaan sensor analog presisi tinggi menggunakan ADC 16-bit eksternal, sistem indikator peringatan audio terintegrasi, desain PCB pengisian daya kustom, serta fitur pembaruan firmware nirkabel (Wi-Fi/BLE OTA) terenkripsi.',
          tags: ['PID Control', '16-bit Precision ADC', 'Audio Alert System', 'Encrypted OTA'],
        },
        {
          title: 'Integrasi Sensor & Antarmuka Grafis (GUI)',
          description:
            'Mengembangkan firmware pada mikrokontroler 32-bit menggunakan antarmuka grafis LVGL, serta mengintegrasikan sensor partikulat optik laser (PM1, PM2.5, PM10, TSP), sensor aliran tekanan diferensial, modul pemantau arus & daya presisi, manajemen daya (PMIC), dan sensor lingkungan (suhu, kelembapan & tekanan) untuk perangkat Portable Weather Station (AWS).',
          tags: ['32-bit MCU', 'LVGL GUI', 'Differential Flow Sensor', 'Power Monitoring', 'PMIC', 'Environmental Sensors'],
        },
        {
          title: 'Pengujian & Kolaborasi Tim R&D',
          description:
            'Melakukan perakitan prototipe komponen SMD, debugging perangkat keras dan firmware, automasi rilis kode melalui GitHub Actions, serta berkolaborasi dengan tim mekanikal (CAD/3D Printing), tim perakitan, dan tim software/server dalam siklus pengembangan produk.',
          tags: ['SMD Prototyping', 'Hardware/Firmware Debugging', 'GitHub Actions CI/CD', 'CAD/3D Printing'],
        },
      ],
      activityPhotos: [
        {
          id: 'photo-artium-1',
          slotCode: 'DOC_ARTIUM // 01',
          title: 'Peluncuran & Demonstrasi Unit HVAS Digital Flow Recorder',
          caption:
            'Demonstrasi operasional antarmuka Digital Flow Recorder pada unit komersial High Volume Air Sampler (HVAS) bersama mitra industri.',
          suggestedPath: '/images/dokumentasi/launching-digital-flow-recorder.jpeg',
          imageUrl: '/images/dokumentasi/launching-digital-flow-recorder.jpeg',
        },
        {
          id: 'photo-artium-2',
          slotCode: 'DOC_ARTIUM // 02',
          title: 'Perancangan & Perakitan Batch PCB Kustom',
          caption:
            'Hasil desain skematik, tata letak PCB kustom, serta perakitan komponen SMD untuk modul kendali instrumen pemantauan kualitas udara.',
          suggestedPath: '/images/dokumentasi/pcb-design.jpeg',
          imageUrl: '/images/dokumentasi/pcb-design.jpeg',
        },
        {
          id: 'photo-artium-3',
          slotCode: 'DOC_ARTIUM // 03',
          title: 'Prototyping Antarmuka Grafis Digital Flow Recorder (HVAS)',
          caption:
            'Pengujian real-time grafik laju aliran udara, pencatatan log, dan tombol kontrol pada layar sentuh LVGL untuk Digital Flow Recorder.',
          suggestedPath: '/images/dokumentasi/prototiping-digital-flow-recorder-HVAS.jpg',
          imageUrl: '/images/dokumentasi/prototiping-digital-flow-recorder-HVAS.jpg',
        },
        {
          id: 'photo-artium-4',
          slotCode: 'DOC_ARTIUM // 04',
          title: 'Prototyping Antarmuka Portable Weather Station & AQMS',
          caption:
            'Tampilan antarmuka grafis pemantauan parameter cuaca dan lingkungan real-time (cahaya, UV, angin, curah hujan, tekanan, suhu & kelembapan).',
          suggestedPath: '/images/dokumentasi/prototiping-new-aqms.jpeg',
          imageUrl: '/images/dokumentasi/prototiping-new-aqms.jpeg',
        },
        {
          id: 'photo-artium-5',
          slotCode: 'DOC_ARTIUM // 05',
          title: 'Prototyping Antarmuka Personal Air Pump',
          caption:
            'Pengujian layar sentuh pengaturan target laju aliran udara (flow setpoint) pada prototipe instrumen Personal Air Pump berbasis kendali PID.',
          suggestedPath: '/images/dokumentasi/Prototiping-Personal-air-pump.jpeg',
          imageUrl: '/images/dokumentasi/Prototiping-Personal-air-pump.jpeg',
        },
      ],
    },
    {
      id: 'exp-pln',
      company: 'PT PLN (Persero) UP3 Bandung',
      role: 'Kerja Praktek (Intern)',
      period: 'Program Kerja Praktek',
      type: 'internship',
      highlights: [
        {
          title: 'Distribusi & Pemeliharaan Gardu Induk',
          description:
            'Berkontribusi dalam menyelesaikan penyeimbangan beban di gardu distribusi serta melakukan observasi lapangan terhadap penyeimbangan dan pemeliharaan gardu induk.',
          tags: ['Power Distribution', 'Load Balancing', 'Gardu Induk', 'Arus Kuat'],
        },
      ],
      activityPhotos: [
        {
          id: 'photo-pln-1',
          slotCode: 'DOC_PLN // 01',
          title: 'Observasi Lapangan Jaringan Distribusi Listrik',
          caption:
            'Kegiatan lapangan bersama tim teknis PT PLN (Persero) UP3 Bandung saat inspeksi jaringan dan penyeimbangan beban distribusi.',
          suggestedPath: '/images/dokumentasi/internhip-pln1.jpeg',
          imageUrl: '/images/dokumentasi/internhip-pln1.jpeg',
        },
        {
          id: 'photo-pln-2',
          slotCode: 'DOC_PLN // 02',
          title: 'Pemeliharaan & Penyeimbangan Beban Gardu Distribusi',
          caption:
            'Dokumentasi langsung proses pengukuran panel kubikel, transformator distribusi, dan penyeimbangan beban di dalam gardu.',
          suggestedPath: '/images/dokumentasi/internship-pln2.jpeg',
          imageUrl: '/images/dokumentasi/internship-pln2.jpeg',
        },
      ],
    },
    {
      id: 'exp-wirausaha',
      company: 'Wirausaha Mandiri',
      role: 'Digital Product & Photo Editor',
      period: '2021 – Sekarang',
      type: 'freelance',
      highlights: [
        {
          title: 'Penyuntingan Visual & Desain Aset Ekspor',
          description:
            'Menawarkan jasa penyuntingan foto profesional sesuai permintaan pelanggan di berbagai platform digital, serta mengembangkan desain tata letak brosur dan aset visual merek untuk produk ekspor.',
          tags: ['Adobe Photoshop', 'Brand Visual Assets', 'Export Brochure Layout'],
        },
      ],
      activityPhotos: [],
    },
  ],
  education: [
    {
      id: 'edu-s2',
      institution: 'Universitas Telkom',
      degree: 'S2 Teknik Elektro (Magister Teknik)',
      specialization: 'Spesialisasi: Energi Terbarukan (Renewable Energy)',
      gpa: '3.60 / 4.00',
      period: 'Agustus 2024 – Juli 2026',
      yudisium: 'Yudisium: 27 Juli 2026',
      researchType: 'Tesis',
      researchTitle:
        'Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions.',
    },
    {
      id: 'edu-s1',
      institution: 'Universitas Telkom',
      degree: 'S1 Teknik Elektro (Sarjana Teknik)',
      specialization: 'Spesialisasi: Sistem Tertanam (Embedded Systems)',
      gpa: '3.49 / 4.00',
      period: 'Agustus 2020 – Agustus 2024',
      researchType: 'Tugas Akhir',
      researchTitle:
        'Sistem Gerbang Otomatis dengan Teknologi Pengenalan Pelat Nomor Kendaraan dan Wajah Pengendara.',
      accuracyMetric: 'Akurasi Uji: 96,67%',
    },
    {
      id: 'edu-sma',
      institution: 'SMA Negeri 1 Garut',
      degree: 'Pendidikan Menengah Atas',
      period: 'Juli 2017 – Juni 2020',
    },
  ],
  publications: [
    {
      id: 'pub-emitor',
      venue: 'Emitor: Jurnal Teknik Elektro — Vol. 26, No. 2',
      role: 'Publikasi Jurnal Ilmiah',
      title:
        'Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions',
      date: 'Juli 2026',
      tags: ['Renewable Energy', 'Bayesian Optimization', 'Deep Reinforcement Learning', 'MPPT PV Systems'],
    },
    {
      id: 'pub-serambi',
      venue: 'Jurnal Serambi Engineering — Vol. 9, No. 4',
      role: 'Publikasi Jurnal Ilmiah',
      title:
        'Implementasi Sistem Gerbang Otomatis dengan Perpaduan Teknologi Pengenalan Pelat Nomor Kendaraan dan Pengenalan Wajah',
      date: 'Oktober 2024',
      note: 'Mencapai akurasi uji pengenalan sistem sebesar 96,67% atau 29 dari 30 data uji berhasil dikenali.',
      tags: ['Computer Vision', 'Pengenalan Pelat Nomor', 'Pengenalan Wajah', 'Embedded Systems'],
    },
  ],
  organizations: [
    {
      id: 'org-lsa',
      name: 'Laboratorium Sensor dan Aktuator',
      institution: 'Universitas Telkom',
      role: 'Divisi Keilmuan & Asisten Praktikum',
      points: [
        'Menyusun modul praktikum, memberikan pelatihan materi kepada sesama asisten laboratorium, dan mempersiapkan kegiatan Running Modul (Runmod).',
        'Mengajar mata kuliah praktikum sensor dan aktuator kepada mahasiswa praktikan serta berkontribusi dalam proses seleksi calon asisten laboratorium.',
      ],
      activityPhotos: [
        {
          id: 'photo-lsa-1',
          slotCode: 'DOC_LAB_LSA // 01',
          title: 'Kegiatan Asistensi Praktikum Sensor dan Aktuator',
          caption:
            'Dokumentasi bersama rekan asisten laboratorium dan mahasiswa praktikan Sensor dan Aktuator di Universitas Telkom.',
          suggestedPath: '/images/dokumentasi/lab-assistant.jpeg',
          imageUrl: '/images/dokumentasi/lab-assistant.jpeg',
        },
      ],
    },
    {
      id: 'org-aptrg',
      name: 'LAB APTRG (Aeromodelling and Payload Telemetry Research Group)',
      institution: 'Universitas Telkom',
      role: 'Magang Divisi Mekanik',
      points: [
        'Melakukan studi independen pada bidang Aeromodelling, merancang konsep pesawat UAV menggunakan perangkat lunak SOLIDWORKS, serta mengimplementasikan rancangan tersebut.',
        'Berkontribusi dalam pembuatan pesawat Fixed-wing untuk ajang Kompetisi Robot Terbang Indonesia (KRTI).',
      ],
      activityPhotos: [],
    },
  ],
  skillCategories: [
    {
      id: 'skill-renewable',
      category: 'Energi Terbarukan & Sistem Tenaga',
      code: 'MOD_01 // RENEWABLE_PWR',
      description: 'Optimasi konversi daya fotovoltaik (MPPT), simulasi sistem energi surya, dan pemantauan daya presisi.',
      skills: [
        'Optimasi MPPT Sistem Fotovoltaik (PV)',
        'Simulasi PVSyst',
        'Kelistrikan Arus Kuat & Arus Lemah',
        'Manajemen & Pemantauan Daya Presisi (Battery Fuel Gauge, PMIC, Power Monitor)',
      ],
    },
    {
      id: 'skill-embedded',
      category: 'Embedded Systems & Firmware',
      code: 'MOD_02 // FW_ARCH',
      description: 'Arsitektur mikrokontroler real-time, GUI tertanam, dan protokol telemetri IoT.',
      skills: [
        'Arsitektur Mikrokontroler 32-bit',
        'FreeRTOS',
        'C/C++ (C++17)',
        'VS Code + PlatformIO',
        'Arduino IDE',
        'LVGL Embedded GUI',
        'Encrypted OTA (Wi-Fi/BLE)',
        'MQTT',
        'LoRa (Long-Range Telemetry)',
        'Multi-GNSS / GPS',
      ],
    },
    {
      id: 'skill-hardware',
      category: 'Hardware, PCB & Sensor Integration',
      code: 'MOD_03 // HW_PCB',
      description: 'Desain skematik & PCB kustom, perakitan prototipe SMD, akuisisi analog presisi, dan sensor industri.',
      skills: [
        'Desain Skematik & Layout PCB (EasyEDA)',
        'Perakitan & Debugging Prototipe SMD',
        'Akuisisi Sinyal Analog & ADC 16-bit Presisi',
        'Sensor Partikulat Laser & Aliran Udara Tekanan Diferensial',
        'Sensor Lingkungan (Suhu, Kelembapan & Tekanan)',
        'Real-Time Clock (RTC) Presisi',
      ],
    },
    {
      id: 'skill-control',
      category: 'Sistem Kendali, Otomasi & AI',
      code: 'MOD_04 // CTRL_AI',
      description: 'Algoritma kendali sistem dinamis, Computer Vision, optimasi cerdas berbasis AI, dan otomasi PLC.',
      skills: [
        'PID Control',
        'Model Predictive Control (MPC / Explicit MPC)',
        'Machine Learning (Data Processing hingga Deployment)',
        'Computer Vision (Pengenalan Wajah & Pelat Nomor)',
        'Bayesian Optimization',
        'Deep Reinforcement Learning (DRL)',
        'PLC (CX-Programmer, CX-Designer)',
      ],
    },
    {
      id: 'skill-software-fab',
      category: 'Rekayasa Perangkat Lunak & Fabrikasi Digital',
      code: 'MOD_05 // SW_FAB',
      description: 'Automasi rilis CI/CD, pemodelan CAD mekanikal, dan fabrikasi prototipe 3D/CNC.',
      skills: [
        'Git & GitHub Actions (CI/CD)',
        'Kodular',
        'Antares',
        'Firebase',
        'Excalidraw & Draw.io',
        'SOLIDWORKS',
        '3D Printing (Bambu Lab, Creality, Snapmaker) & Desktop CNC Prototyping',
        'Adobe Photoshop',
      ],
    },
    {
      id: 'skill-management',
      category: 'Non-Teknis',
      code: 'MOD_06 // SOFT_SKILLS',
      description: 'Kepemimpinan teknis, kolaborasi tim lintas disiplin Agile/Scrum, dan pemecahan masalah.',
      skills: [
        'Kepemimpinan',
        'Kerjasama Tim Lintas Disiplin (Agile/Scrum)',
        'Komitmen & Penyelesaian Masalah Teknis',
      ],
    },
  ],
};

const portfolioEn: PortfolioData = {
  name: 'FIRAS MAULANA LASIDI, S.T., M.T.',
  titles: [
    'Embedded Systems & IoT R&D Engineer',
    'M.Eng. in Electrical Engineering (Renewable Energy Specialization)',
  ],
  tagline:
    'Designing, developing, and validating high-precision environmental monitoring instruments and AI-driven renewable energy optimization systems.',
  contact: {
    phone: '+628112000137',
    whatsappUrl:
      'https://wa.me/628112000137?text=Hello%20Firas%2C%20I%20would%20like%20to%20connect%20regarding%20your%20engineering%20portfolio.',
    email: 'Firas.maulana29@gmail.com',
    location: 'Tarogong Kaler, Garut Regency, West Java 44151, Indonesia',
    linkedinLabel: 'www.linkedin.com/in/firasmaulana21',
    linkedinUrl: 'https://www.linkedin.com/in/firasmaulana21',
  },
  summary:
    'Bachelor of Electrical Engineering (Embedded Systems specialization) and Master of Electrical Engineering (Renewable Energy specialization) graduate, as well as an Embedded Systems, Electronics, and IoT R&D Engineer with 2 years of professional experience designing, developing, and testing high-precision environmental monitoring instruments. Proficient in 32-bit microcontroller architectures, C++17 and FreeRTOS firmware development in PlatformIO, custom PCB schematic and layout design (EasyEDA), advanced control algorithms (PID, MPC), Machine Learning, and PLC automation. Experienced in engineering hardware and firmware for High Volume Air Sampler (HVAS) units and KLH-certified Air Quality Monitoring Systems (AQMS), alongside AI-based Maximum Power Point Tracking (MPPT) optimization for photovoltaic systems and PVSyst energy simulations.',
  stats: [
    {
      value: '2 Years',
      label: 'Professional R&D Experience',
      sublabel: 'Embedded Systems, Electronics & IoT',
    },
    {
      value: '3.60 / 4.00',
      label: 'Master (M.Eng.) Electrical Engineering GPA',
      sublabel: 'Renewable Energy Specialization — Telkom University',
    },
    {
      value: '3.49 / 4.00',
      label: 'Bachelor (B.Eng.) Electrical Engineering GPA',
      sublabel: 'Embedded Systems Specialization — Telkom University',
    },
  ],
  featuredProjects: [
    {
      id: 'aqms-klh',
      title: 'Air Quality Monitoring System (AQMS) & AirScanner Pro',
      codeName: 'SYS-AQMS-KLH25',
      badge: 'KLH Certified (August 2025)',
      summary:
        'Electronics architecture, multi-gas module integration, GPS tracking, precision battery management, and MQTT telemetry for AirScanner Pro & Portable AQMS.',
      description:
        'Designed the electronics hardware, multi-gas sensor integration, GPS location tracking, precision battery management, and MQTT telemetry communication for air quality monitoring units (including AirScanner Pro and Portable AQMS), successfully passing official connectivity certification by Indonesia’s Ministry of Environment and Forestry (KLH) in August 2025.',
      architectureHighlights: [
        'Developed 32-bit microcontroller firmware featuring responsive LVGL embedded graphical user interfaces.',
        'Integrated multi-gas modules, optical laser particulate sensors (PM1, PM2.5, PM10, TSP), and environmental sensors (temperature, humidity, pressure) for Portable Weather Stations (AWS).',
        'Implemented real-time MQTT telemetry with GPS tracking, precision battery fuel-gauge management, and integrated current/power monitoring.',
        'Passed official connectivity certification testing by the Ministry of Environment and Forestry (KLH) in August 2025.',
      ],
      hardwareSpecs: [
        { label: 'Core MCU', value: '32-bit Dual-Core Microcontroller' },
        { label: 'RTOS & GUI', value: 'FreeRTOS + LVGL GUI (C++17)' },
        { label: 'Sensors', value: 'Multi-gas, Laser PM (1/2.5/10/TSP), Env.' },
        { label: 'Power & Telemetry', value: 'Battery Fuel Gauge, PMIC, MQTT, GPS' },
      ],
      techStack: ['32-bit MCU', 'C++17', 'FreeRTOS', 'LVGL GUI', 'MQTT', 'Power Management', 'Multi-Gas'],
      impact: 'Officially Certified for Connectivity by Ministry of Environment (KLH RI, Aug 2025).',
    },
    {
      id: 'dfr25-hvas',
      title: 'Digital Flow Recorder (DFR25-A0) & High Volume Air Sampler (HVAS)',
      codeName: 'HW-DFR25-HVAS',
      badge: 'HVAS Instrument & Custom PCB',
      summary:
        'Electronics hardware engineering, custom PCB schematic & layout design, and embedded firmware for the HVAS Digital Flow Recorder.',
      description:
        'Designed the electronics hardware, created custom PCB schematics and layouts, and programmed real-time firmware for the Digital Flow Recorder (DFR25-A0) instrument integrated into High Volume Air Sampler (HVAS) units.',
      architectureHighlights: [
        'Authored custom PCB schematics and layouts using EasyEDA and carried out SMD prototype assembly.',
        'Integrated high-precision differential pressure airflow sensors for accurate digital volumetric flow logging.',
        'Programmed real-time firmware, sensor calibration routines, and high-precision industrial Real-Time Clock (RTC) timestamping.',
        'Executed hardware/firmware debugging while collaborating with mechanical (CAD/3D Printing) and assembly teams.',
      ],
      hardwareSpecs: [
        { label: 'Instrument ID', value: 'Digital Flow Recorder (DFR25-A0) & HVAS' },
        { label: 'Flow Sensing', value: 'Differential Pressure Airflow Sensor' },
        { label: 'Timekeeping', value: 'High-Precision Industrial RTC' },
        { label: 'PCB & Assembly', value: 'Custom PCB Layout (EasyEDA) & SMD' },
      ],
      techStack: ['Embedded C++', 'EasyEDA PCB', 'Airflow Sensing', 'Industrial RTC', 'SMD Prototyping', 'GitHub Actions'],
      impact: 'Digital Flow Recorder (DFR25-A0) fully integrated into commercial HVAS units.',
    },
    {
      id: 'personal-air-pump',
      title: 'High-Precision Personal Air Pump Instrument',
      codeName: 'CTRL-PUMP-PID',
      badge: 'Closed-Loop PID + Encrypted OTA',
      summary:
        'Closed-loop PID airflow control, high-precision 16-bit analog acquisition, audio alert system, custom charger PCB, and encrypted Wi-Fi/BLE OTA.',
      description:
        'Engineered a closed-loop PID airflow regulation system, high-precision 16-bit external ADC analog sensing, an integrated audio warning indicator system, custom battery charging PCB, and encrypted wireless firmware update pipeline (Wi-Fi/BLE OTA).',
      architectureHighlights: [
        'Developed a closed-loop PID airflow controller to stabilize intake flow rates under varying filter loads.',
        'Implemented high-precision 16-bit external ADC analog acquisition alongside precision power monitoring.',
        'Designed an integrated audio alert subsystem and custom battery charging PCB.',
        'Built encrypted Wi-Fi/BLE Over-The-Air (OTA) firmware updates automated via GitHub Actions CI/CD.',
      ],
      hardwareSpecs: [
        { label: 'Control Loop', value: 'Closed-Loop PID Algorithm' },
        { label: 'Analog Front-End', value: 'High-Precision 16-bit External ADC' },
        { label: 'Audio & Power', value: 'Audio Alert Codec + Custom Charger PCB' },
        { label: 'Firmware Update', value: 'Encrypted Wi-Fi / BLE OTA' },
      ],
      techStack: ['PID Control', '16-bit Precision ADC', 'Audio Alert System', 'Encrypted OTA', 'BLE / Wi-Fi', 'GitHub Actions'],
      impact: 'High-stability airflow regulation backed by secure encrypted wireless firmware updates.',
    },
    {
      id: 'hybrid-bo-drl-mppt',
      title: 'Hybrid Bayesian Optimization & Deep Reinforcement Learning MPPT',
      codeName: 'RE-PV-MPPT26',
      badge: 'Emitor: Journal of Electrical Eng. (July 2026)',
      summary:
        'AI-driven Maximum Power Point Tracking (MPPT) optimization for photovoltaic (PV) systems operating under dynamic irradiance conditions.',
      description:
        'Master’s thesis research in Renewable Energy at Telkom University and published journal paper in Emitor: Jurnal Teknik Elektro — Vol. 26, No. 2 (July 2026), combining Bayesian Optimization (BO) with Deep Reinforcement Learning (DRL) to enhance PV MPPT performance.',
      architectureHighlights: [
        'Combined Bayesian Optimization (BO) exploration with Deep Reinforcement Learning (DRL) policy adaptation for PV MPPT.',
        'Achieved rapid convergence under dynamic solar irradiance shifts and partial shading scenarios.',
        'Integrated solar energy system modeling in PVSyst with an end-to-end Machine Learning workflow from data processing to deployment.',
        'Published in Emitor: Jurnal Teknik Elektro — Vol. 26, No. 2 (July 2026).',
      ],
      hardwareSpecs: [
        { label: 'Specialization', value: 'Renewable Energy & Photovoltaic Systems' },
        { label: 'Algorithm', value: 'Hybrid Bayesian Optimization + DRL' },
        { label: 'Simulation & Power', value: 'PVSyst & Dynamic MPPT PV Control' },
        { label: 'Journal Venue', value: 'Emitor: Jurnal Teknik Elektro Vol. 26 No. 2' },
      ],
      techStack: ['Renewable Energy', 'MPPT PV', 'Bayesian Optimization', 'Deep Reinforcement Learning', 'PVSyst'],
      impact: 'M.Eng. Thesis in Renewable Energy (GPA 3.60) & Published in Emitor Vol. 26 No. 2 (July 2026).',
    },
  ],
  experiences: [
    {
      id: 'exp-artium',
      company: 'PT Artium Multikarya Indonesia',
      role: 'Research & Development (R&D) Staff — Embedded Systems & Electronics',
      period: '2024 – Present (2 Years)',
      type: 'fulltime',
      highlights: [
        {
          title: 'Digital Flow Recorder (DFR25-A0) & HVAS Development',
          description:
            'Designed electronics hardware, authored custom PCB schematics and layouts, and programmed embedded firmware for the Digital Flow Recorder instrument inside High Volume Air Sampler (HVAS) units.',
          tags: ['DFR25-A0', 'HVAS', 'Custom PCB (EasyEDA)', 'Embedded Firmware'],
        },
        {
          title: 'Air Quality Monitoring System (AQMS) Engineering',
          description:
            'Engineered electronics architecture, multi-gas module integration, GPS tracking, precision battery management, and MQTT telemetry for air quality monitors (including AirScanner Pro and Portable AQMS) that passed official KLH connectivity certification in August 2025.',
          tags: ['AQMS', 'KLH Certified', 'Multi-Gas', 'MQTT', 'Battery Management', 'GPS'],
        },
        {
          title: 'Personal Air Pump Instrument Engineering',
          description:
            'Developed closed-loop PID airflow control, high-precision 16-bit external ADC sensing, integrated audio warning indicators, custom battery charging PCB layout, and encrypted Wi-Fi/BLE Over-The-Air (OTA) firmware updates.',
          tags: ['PID Control', '16-bit Precision ADC', 'Audio Alert System', 'Encrypted OTA'],
        },
        {
          title: 'Sensor Integration & Embedded Graphical User Interface (GUI)',
          description:
            'Developed 32-bit microcontroller firmware running LVGL embedded GUIs, integrating optical laser particulate sensors (PM1, PM2.5, PM10, TSP), differential pressure airflow sensors, precision current/power monitors, PMIC power management, and environmental sensors for Portable Weather Stations (AWS).',
          tags: ['32-bit MCU', 'LVGL GUI', 'Differential Flow Sensor', 'Power Monitoring', 'PMIC', 'Environmental Sensors'],
        },
        {
          title: 'Testing & Cross-Functional R&D Collaboration',
          description:
            'Conducted SMD prototype assembly, hardware and firmware debugging, automated code release workflows via GitHub Actions, and collaborated closely with mechanical (CAD/3D Printing), production assembly, and software/server teams.',
          tags: ['SMD Prototyping', 'Hardware/Firmware Debugging', 'GitHub Actions CI/CD', 'CAD/3D Printing'],
        },
      ],
      activityPhotos: [
        {
          id: 'photo-artium-1',
          slotCode: 'DOC_ARTIUM // 01',
          title: 'HVAS Digital Flow Recorder Launch & Live Demo',
          caption:
            'Demonstrating the Digital Flow Recorder interface and operation on a commercial High Volume Air Sampler (HVAS) unit with industry partners.',
          suggestedPath: '/images/dokumentasi/launching-digital-flow-recorder.jpeg',
          imageUrl: '/images/dokumentasi/launching-digital-flow-recorder.jpeg',
        },
        {
          id: 'photo-artium-2',
          slotCode: 'DOC_ARTIUM // 02',
          title: 'Custom PCB Design & Batch SMD Assembly',
          caption:
            'Custom-designed schematics, PCB layouts, and SMD hardware assembly for environmental monitoring controller boards.',
          suggestedPath: '/images/dokumentasi/pcb-design.jpeg',
          imageUrl: '/images/dokumentasi/pcb-design.jpeg',
        },
        {
          id: 'photo-artium-3',
          slotCode: 'DOC_ARTIUM // 03',
          title: 'Digital Flow Recorder (HVAS) GUI Prototyping',
          caption:
            'Testing real-time airflow graphing, logging, and control buttons on the LVGL touchscreen interface for the Digital Flow Recorder.',
          suggestedPath: '/images/dokumentasi/prototiping-digital-flow-recorder-HVAS.jpg',
          imageUrl: '/images/dokumentasi/prototiping-digital-flow-recorder-HVAS.jpg',
        },
        {
          id: 'photo-artium-4',
          slotCode: 'DOC_ARTIUM // 04',
          title: 'Portable Weather Station & AQMS UI Prototyping',
          caption:
            'Embedded graphical dashboard displaying real-time environmental parameters (light, UV index, wind speed/direction, rainfall, pressure, temp & humidity).',
          suggestedPath: '/images/dokumentasi/prototiping-new-aqms.jpeg',
          imageUrl: '/images/dokumentasi/prototiping-new-aqms.jpeg',
        },
        {
          id: 'photo-artium-5',
          slotCode: 'DOC_ARTIUM // 05',
          title: 'Personal Air Pump Interface Prototyping',
          caption:
            'Validating the touchscreen flow-rate setpoint selector on the closed-loop PID Personal Air Pump prototype.',
          suggestedPath: '/images/dokumentasi/Prototiping-Personal-air-pump.jpeg',
          imageUrl: '/images/dokumentasi/Prototiping-Personal-air-pump.jpeg',
        },
      ],
    },
    {
      id: 'exp-pln',
      company: 'PT PLN (Persero) UP3 Bandung',
      role: 'Electrical Engineering Intern',
      period: 'Internship Program',
      type: 'internship',
      highlights: [
        {
          title: 'Power Distribution & Substation Maintenance',
          description:
            'Contributed to resolving load balancing across distribution substations and performed field observations on main substation load balancing and maintenance operations.',
          tags: ['Power Distribution', 'Load Balancing', 'Substations', 'High Voltage'],
        },
      ],
      activityPhotos: [
        {
          id: 'photo-pln-1',
          slotCode: 'DOC_PLN // 01',
          title: 'Power Distribution Network Field Inspection',
          caption:
            'On-site fieldwork alongside PT PLN (Persero) UP3 Bandung technical staff inspecting power lines and distribution load balancing.',
          suggestedPath: '/images/dokumentasi/internhip-pln1.jpeg',
          imageUrl: '/images/dokumentasi/internhip-pln1.jpeg',
        },
        {
          id: 'photo-pln-2',
          slotCode: 'DOC_PLN // 02',
          title: 'Distribution Substation Maintenance & Load Balancing',
          caption:
            'Direct field observation of switchgear panels, distribution transformers, and load balancing operations inside the substation.',
          suggestedPath: '/images/dokumentasi/internship-pln2.jpeg',
          imageUrl: '/images/dokumentasi/internship-pln2.jpeg',
        },
      ],
    },
    {
      id: 'exp-wirausaha',
      company: 'Independent Venture',
      role: 'Digital Product & Photo Editor',
      period: '2021 – Present',
      type: 'freelance',
      highlights: [
        {
          title: 'Visual Editing & Export Brand Assets',
          description:
            'Provided tailored professional photo editing services for clients across digital platforms, and designed commercial brochure layouts and brand visual assets for export products.',
          tags: ['Adobe Photoshop', 'Brand Visual Assets', 'Export Brochure Layout'],
        },
      ],
      activityPhotos: [],
    },
  ],
  education: [
    {
      id: 'edu-s2',
      institution: 'Telkom University',
      degree: 'M.Eng. in Electrical Engineering',
      specialization: 'Specialization: Renewable Energy',
      gpa: '3.60 / 4.00',
      period: 'August 2024 – July 2026',
      yudisium: 'Graduation Clearance: July 27, 2026',
      researchType: 'Master’s Thesis',
      researchTitle:
        'Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions.',
    },
    {
      id: 'edu-s1',
      institution: 'Telkom University',
      degree: 'B.Eng. in Electrical Engineering',
      specialization: 'Specialization: Embedded Systems',
      gpa: '3.49 / 4.00',
      period: 'August 2020 – August 2024',
      researchType: 'Undergraduate Thesis',
      researchTitle:
        'Automated Gate System Integrating Vehicle License Plate Recognition and Driver Facial Recognition.',
      accuracyMetric: 'Test Accuracy: 96.67%',
    },
    {
      id: 'edu-sma',
      institution: 'SMA Negeri 1 Garut',
      degree: 'Senior High School',
      period: 'July 2017 – June 2020',
    },
  ],
  publications: [
    {
      id: 'pub-emitor',
      venue: 'Emitor: Jurnal Teknik Elektro — Vol. 26, No. 2',
      role: 'Peer-Reviewed Journal',
      title:
        'Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions',
      date: 'July 2026',
      tags: ['Renewable Energy', 'Bayesian Optimization', 'Deep Reinforcement Learning', 'MPPT PV Systems'],
    },
    {
      id: 'pub-serambi',
      venue: 'Jurnal Serambi Engineering — Vol. 9, No. 4',
      role: 'Peer-Reviewed Journal',
      title:
        'Implementation of an Automated Gate System Combining License Plate Recognition and Facial Recognition Technologies',
      date: 'October 2024',
      note: 'Achieved 96.67% system recognition accuracy (29 out of 30 test cases accurately identified).',
      tags: ['Computer Vision', 'License Plate Recognition', 'Face Recognition', 'Embedded Systems'],
    },
  ],
  organizations: [
    {
      id: 'org-lsa',
      name: 'Sensor & Actuator Laboratory',
      institution: 'Telkom University',
      role: 'Academic Division & Practicum Assistant',
      points: [
        'Authored laboratory practicum modules, trained fellow lab assistants, and coordinated Running Module (Runmod) preparations.',
        'Taught sensor and actuator practicum courses to undergraduate students and contributed to recruiting prospective laboratory assistants.',
      ],
      activityPhotos: [
        {
          id: 'photo-lsa-1',
          slotCode: 'DOC_LAB_LSA // 01',
          title: 'Sensor & Actuator Practicum Teaching Session',
          caption:
            'Together with fellow laboratory assistants and undergraduate students during Sensor & Actuator practicums at Telkom University.',
          suggestedPath: '/images/dokumentasi/lab-assistant.jpeg',
          imageUrl: '/images/dokumentasi/lab-assistant.jpeg',
        },
      ],
    },
    {
      id: 'org-aptrg',
      name: 'LAB APTRG (Aeromodelling and Payload Telemetry Research Group)',
      institution: 'Telkom University',
      role: 'Mechanical Division Intern',
      points: [
        'Conducted independent studies in aeromodelling, designed UAV aircraft concepts in SOLIDWORKS, and fabricated functional prototypes.',
        'Contributed to manufacturing Fixed-wing UAVs for the Indonesian Flying Robot Contest (KRTI).',
      ],
      activityPhotos: [],
    },
  ],
  skillCategories: [
    {
      id: 'skill-renewable',
      category: 'Renewable Energy & Power Systems',
      code: 'MOD_01 // RENEWABLE_PWR',
      description: 'Photovoltaic MPPT power optimization, solar system simulation, and precision power monitoring.',
      skills: [
        'Photovoltaic (PV) MPPT Optimization',
        'PVSyst Energy Simulation',
        'High-Voltage & Low-Voltage Electrical Systems',
        'Precision Power Management & Monitoring (Battery Fuel Gauge, PMIC, Power Monitor)',
      ],
    },
    {
      id: 'skill-embedded',
      category: 'Embedded Systems & Firmware',
      code: 'MOD_02 // FW_ARCH',
      description: 'Real-time 32-bit microcontroller architecture, embedded GUIs, and IoT telemetry protocols.',
      skills: [
        '32-bit Microcontroller Architecture',
        'FreeRTOS',
        'C/C++ (C++17)',
        'VS Code + PlatformIO',
        'Arduino IDE',
        'LVGL Embedded GUI',
        'Encrypted OTA (Wi-Fi/BLE)',
        'MQTT',
        'LoRa (Long-Range Telemetry)',
        'Multi-GNSS / GPS',
      ],
    },
    {
      id: 'skill-hardware',
      category: 'Hardware, PCB & Sensor Integration',
      code: 'MOD_03 // HW_PCB',
      description: 'Custom PCB schematics & layout, SMD prototyping, precision analog acquisition, and industrial sensors.',
      skills: [
        'Custom PCB Schematic & Layout (EasyEDA)',
        'SMD Prototype Assembly & Debugging',
        'Precision 16-bit Analog Acquisition (ADC)',
        'Laser Particulate & Differential Pressure Airflow Sensors',
        'Environmental Sensors (Temp, Humidity & Pressure)',
        'High-Precision Real-Time Clock (RTC)',
      ],
    },
    {
      id: 'skill-control',
      category: 'Control Systems, Automation & AI',
      code: 'MOD_04 // CTRL_AI',
      description: 'Dynamic control algorithms, Computer Vision, AI optimization, and PLC automation.',
      skills: [
        'PID Control',
        'Model Predictive Control (MPC / Explicit MPC)',
        'Machine Learning (Data Processing to Deployment)',
        'Computer Vision (Facial & License Plate Recognition)',
        'Bayesian Optimization',
        'Deep Reinforcement Learning (DRL)',
        'PLC (CX-Programmer, CX-Designer)',
      ],
    },
    {
      id: 'skill-software-fab',
      category: 'Software Engineering & Digital Fabrication',
      code: 'MOD_05 // SW_FAB',
      description: 'CI/CD release automation, mechanical CAD modeling, and 3D printing / CNC prototyping.',
      skills: [
        'Git & GitHub Actions (CI/CD)',
        'Kodular',
        'Antares',
        'Firebase',
        'Excalidraw & Draw.io',
        'SOLIDWORKS',
        '3D Printing (Bambu Lab, Creality, Snapmaker) & Desktop CNC Prototyping',
        'Adobe Photoshop',
      ],
    },
    {
      id: 'skill-management',
      category: 'Leadership & Soft Skills',
      code: 'MOD_06 // SOFT_SKILLS',
      description: 'Technical leadership, cross-disciplinary Agile/Scrum collaboration, and problem solving.',
      skills: [
        'Technical Leadership',
        'Cross-Disciplinary Teamwork (Agile/Scrum)',
        'Commitment & Technical Problem Solving',
      ],
    },
  ],
};

export const portfolioDataByLang: Record<Language, PortfolioData> = {
  id: portfolioId,
  en: portfolioEn,
};

export function getPortfolioData(lang: Language): PortfolioData {
  return portfolioDataByLang[lang];
}

export const portfolioData: PortfolioData = portfolioId;
