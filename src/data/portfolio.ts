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

export const portfolioData: PortfolioData = {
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
    'Lulusan Sarjana (S1) Teknik Elektro dengan spesialisasi Sistem Tertanam (Embedded Systems) dan Magister (S2) Teknik Elektro dengan spesialisasi Energi Terbarukan (Renewable Energy), serta Insinyur R&D Sistem Tertanam, Elektronika, dan IoT dengan pengalaman profesional selama 2 tahun dalam merancang, mengembangkan, dan menguji instrumen pemantauan lingkungan berpresisi tinggi. Menguasai arsitektur mikrokontroler 32-bit (ESP32), pengembangan firmware menggunakan C++17 dan FreeRTOS pada PlatformIO, perancangan skematik dan tata letak PCB kustom (EasyEDA), serta penerapan algoritma kendali lanjut (PID, MPC), Machine Learning, dan PLC. Berpengalaman dalam pengembangan teknis perangkat keras dan firmware untuk unit High Volume Air Sampler (HVAS) dan Air Quality Monitoring System (AQMS) tersertifikasi KLH, serta riset optimasi Maximum Power Point Tracking (MPPT) pada sistem fotovoltaik berbasis kecerdasan buatan dan simulasi sistem energi menggunakan PVSyst.',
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
        'Pengembangan firmware pada mikrokontroler 32-bit (ESP32) menggunakan antarmuka grafis LVGL.',
        'Integrasi modul multi-gas, sensor partikulat optik laser (PM1, PM2.5, PM10, TSP), dan sensor lingkungan (suhu, kelembapan & tekanan) pada Portable Weather Station (AWS).',
        'Komunikasi telemetri MQTT real-time dengan pelacakan lokasi GPS, manajemen daya baterai presisi, serta pemantauan arus & daya terintegrasi.',
        'Lulus uji sertifikasi konektivitas Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
      ],
      hardwareSpecs: [
        { label: 'Core MCU', value: '32-bit Dual-Core MCU (ESP32)' },
        { label: 'RTOS & GUI', value: 'FreeRTOS + LVGL GUI (C++17)' },
        { label: 'Sensors', value: 'Multi-gas, Laser PM (1/2.5/10/TSP), Env.' },
        { label: 'Power & Telemetry', value: 'Battery Fuel Gauge, PMIC, MQTT, GPS' },
      ],
      techStack: ['ESP32', 'C++17', 'FreeRTOS', 'LVGL GUI', 'MQTT', 'Power Management', 'Multi-Gas'],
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
            'Mengembangkan firmware pada mikrokontroler 32-bit (ESP32) menggunakan antarmuka grafis LVGL, serta mengintegrasikan sensor partikulat optik laser (PM1, PM2.5, PM10, TSP), sensor aliran tekanan diferensial, modul pemantau arus & daya presisi, manajemen daya (PMIC), dan sensor lingkungan (suhu, kelembapan & tekanan) untuk perangkat Portable Weather Station (AWS).',
          tags: ['ESP32', 'LVGL GUI', 'Differential Flow Sensor', 'Power Monitoring', 'PMIC', 'Environmental Sensors'],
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
          title: 'Perancangan PCB & Perakitan Prototipe HVAS / DFR25-A0',
          caption: 'Dokumentasi perancangan PCB kustom, perakitan komponen SMD, dan pengujian instrumen Digital Flow Recorder (DFR25-A0) pada unit HVAS.',
          suggestedPath: '/images/dokumentasi/artium-hvas-dfr25.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-artium-2',
          slotCode: 'DOC_ARTIUM // 02',
          title: 'Pengujian & Sertifikasi Konektivitas AQMS KLH',
          caption: 'Dokumentasi integrasi unit AirScanner Pro & Portable AQMS yang lulus uji sertifikasi konektivitas Kementerian Lingkungan Hidup (Agustus 2025).',
          suggestedPath: '/images/dokumentasi/artium-aqms-klh.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-artium-3',
          slotCode: 'DOC_ARTIUM // 03',
          title: 'Pengujian Personal Air Pump & Portable Weather Station (AWS)',
          caption: 'Dokumentasi pengujian sistem kendali aliran PID Personal Air Pump, antarmuka grafis tertanam LVGL, serta perangkat AWS.',
          suggestedPath: '/images/dokumentasi/artium-pump-aws.jpg',
          imageUrl: '',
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
          title: 'Penyeimbangan Beban Gardu Distribusi',
          caption: 'Dokumentasi kegiatan lapangan saat pengukuran dan penyelesaian penyeimbangan beban pada gardu distribusi PT PLN (Persero) UP3 Bandung.',
          suggestedPath: '/images/dokumentasi/pln-gardu-distribusi.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-pln-2',
          slotCode: 'DOC_PLN // 02',
          title: 'Observasi & Pemeliharaan Gardu Induk',
          caption: 'Dokumentasi observasi lapangan terhadap penyeimbangan dan pemeliharaan gardu induk.',
          suggestedPath: '/images/dokumentasi/pln-gardu-induk.jpg',
          imageUrl: '',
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
      activityPhotos: [
        {
          id: 'photo-wirausaha-1',
          slotCode: 'DOC_CREATIVE // 01',
          title: 'Portofolio Desain Brosur & Aset Visual Ekspor',
          caption: 'Showcase hasil perancangan tata letak brosur komersial dan identitas visual merek untuk produk ekspor.',
          suggestedPath: '/images/dokumentasi/wirausaha-aset-ekspor.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-wirausaha-2',
          slotCode: 'DOC_CREATIVE // 02',
          title: 'Penyuntingan Foto Produk Komersial',
          caption: 'Dokumentasi hasil penyuntingan foto profesional sesuai permintaan pelanggan di berbagai platform digital.',
          suggestedPath: '/images/dokumentasi/wirausaha-photo-editing.jpg',
          imageUrl: '',
        },
      ],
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
          title: 'Kegiatan Mengajar Praktikum & Running Modul',
          caption: 'Dokumentasi kegiatan asistensi praktikum Sensor dan Aktuator serta pelatihan modul di Universitas Telkom.',
          suggestedPath: '/images/dokumentasi/lab-sensor-aktuator.jpg',
          imageUrl: '',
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
      activityPhotos: [
        {
          id: 'photo-aptrg-1',
          slotCode: 'DOC_UAV_APTRG // 01',
          title: 'Perancangan CAD SOLIDWORKS & Manufaktur UAV Fixed-Wing KRTI',
          caption: 'Dokumentasi perancangan struktur mekanik pesawat tanpa awak (UAV) dan perakitan wahana Fixed-wing untuk ajang KRTI.',
          suggestedPath: '/images/dokumentasi/aptrg-uav-krti.jpg',
          imageUrl: '',
        },
      ],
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
        'Arsitektur Mikrokontroler 32-bit (ESP32)',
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
