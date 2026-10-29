export interface ContactInfo {
  phone: string;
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
   * contoh: '/images/dokumentasi/hvas-dfr25.jpg'.
   * Biarkan kosong ('') untuk menampilkan template placeholder blueprint R&D.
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
    'Merancang, memproduksi, dan menguji instrumen pemantauan lingkungan berpresisi tinggi serta optimasi sistem energi terbarukan berbasis kecerdasan buatan dari tahap prototipe hingga produk komersial tersertifikasi.',
  contact: {
    phone: '+628112000137',
    email: 'Firas.maulana29@gmail.com',
    location: 'Tarogong Kaler, Kabupaten Garut, 44151',
    linkedinLabel: 'www.linkedin.com/in/firasmaulana21',
    linkedinUrl: 'https://www.linkedin.com/in/firasmaulana21',
  },
  summary:
    'Lulusan Magister (S2) Teknik Elektro dengan spesialisasi Energi Terbarukan (Renewable Energy) serta Insinyur R&D Sistem Tertanam (Embedded Systems), Elektronika, dan IoT dengan pengalaman profesional selama 2 tahun dalam merancang, memproduksi, dan menguji instrumen pemantauan lingkungan berpresisi tinggi dari tahap prototipe hingga produk komersial. Menguasai arsitektur mikrokontroler berbasis ESP32-S3, pengembangan firmware menggunakan C++17 dan FreeRTOS pada PlatformIO, perancangan PCB kustom (EasyEDA), serta penerapan algoritma kendali lanjut (PID, MPC), Machine Learning, dan PLC. Memiliki rekam jejak teruji dalam memimpin pengembangan teknis perangkat High Volume Air Sampler (HVAS) dan Air Quality Monitoring System (AQMS) tersertifikasi KLH, serta riset optimasi Maximum Power Point Tracking (MPPT) pada sistem fotovoltaik berbasis kecerdasan buatan dan simulasi sistem energi menggunakan PVSyst.',
  stats: [
    {
      value: '2+ Tahun',
      label: 'Pengalaman R&D Industri',
      sublabel: 'Prototipe hingga produksi batch komersial',
    },
    {
      value: 'KLH RI',
      label: 'Sertifikasi Resmi AQMS',
      sublabel: 'Konektivitas teruji Agustus 2025',
    },
    {
      value: '3.60 / 4.00',
      label: 'IPK Magister (S2)',
      sublabel: 'Spesialisasi Energi Terbarukan — Tel-U',
    },
    {
      value: '96.67%',
      label: 'Akurasi Computer Vision',
      sublabel: 'Sistem Gerbang Otomatis (ANPR & Face ID)',
    },
  ],
  featuredProjects: [
    {
      id: 'aqms-klh',
      title: 'Air Quality Monitoring System (AQMS) & AirScanner Pro',
      codeName: 'SYS-AQMS-KLH25',
      badge: 'Tersertifikasi KLH (Agustus 2025)',
      summary:
        'Arsitektur perangkat keras dan jaringan edge computing untuk pemantauan kualitas udara real-time (AirScanner Pro & Next-Gen Portable AQMS).',
      description:
        'Merancang arsitektur perangkat keras dan jaringan edge computing pada sistem pemantauan kualitas udara (termasuk unit AirScanner Pro dan Next-Gen Portable AQMS dengan pelacakan GPS, manajemen baterai MAX17048, serta telemetri MQTT) yang berhasil meraih sertifikasi konektivitas resmi dari Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
      architectureHighlights: [
        'Standarisasi arsitektur MCU ESP32-S3 dengan PSRAM untuk eksekusi GUI LVGL v8 secara responsif.',
        'Integrasi sensor partikulat optik laser (PM1, PM2.5, PM10, TSP) dan sensor lingkungan (BME280/AHT25) pada Portable Weather Station (AWS).',
        'Telemetri MQTT real-time berdaya rendah dengan pelacakan Multi-GNSS/GPS dan fuel gauge MAX17048 & PMIC AXP2101.',
        'Lulus uji konektivitas dan regulasi Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
      ],
      hardwareSpecs: [
        { label: 'Core MCU', value: 'ESP32-S3 (Octal PSRAM)' },
        { label: 'RTOS & GUI', value: 'FreeRTOS + LVGL v8 (C++17)' },
        { label: 'Sensors', value: 'Laser PM (PM1/2.5/10/TSP), BME280, AHT25' },
        { label: 'Power & Telemetry', value: 'MAX17048, AXP2101, INA226, MQTT, GPS' },
      ],
      techStack: ['ESP32-S3', 'C++17', 'FreeRTOS', 'LVGL v8', 'MQTT', 'MAX17048', 'EasyEDA'],
      impact: 'Sertifikasi Konektivitas Resmi KLH RI (Agustus 2025) & Pameran Lab Indonesia ICE BSD.',
    },
    {
      id: 'dfr25-hvas',
      title: 'Digital Flow Recorder (DFR25-A0) & High Volume Air Sampler (HVAS)',
      codeName: 'HW-DFR25-HVAS',
      badge: 'Produksi Batch Komersial',
      summary:
        'Instrumen pencatat laju aliran udara digital dan kendali High Volume Air Sampler komersial untuk distribusi mitra industri.',
      description:
        'Memimpin perancangan perangkat keras, desain PCB kustom, dan firmware untuk unit High Volume Air Sampler (HVAS) komersial, serta mengawal proses perakitan dan produksi batch komersial untuk distribusi ke mitra industri (PT Bestari).',
      architectureHighlights: [
        'Desain skematik dan layout PCB kustom tahan gangguan elektromagnetik (EMI) industri menggunakan EasyEDA.',
        'Integrasi sensor aliran tekanan diferensial presisi tinggi (Omron D6F, seri ADP/AFM) untuk pembacaan laju aliran volumetrik akurat.',
        'Manajemen siklus penuh dari prototipe R&D, perakitan SMD, kalibrasi, hingga produksi batch komersial.',
        'Distribusi unit komersial siap pakai kepada mitra industri strategis (PT Bestari).',
      ],
      hardwareSpecs: [
        { label: 'Instrument ID', value: 'DFR25-A0 / Commercial HVAS' },
        { label: 'Flow Sensing', value: 'Omron D6F & ADP/AFM Differential Pressure' },
        { label: 'Timekeeping', value: 'Industrial RTC (DS3231 / PCF85063)' },
        { label: 'PCB Design', value: 'Custom Multi-layer SMD Layout (EasyEDA)' },
      ],
      techStack: ['Embedded C++', 'EasyEDA PCB', 'Omron D6F', 'ADP/AFM Series', 'SMD Assembly', 'CI/CD Firmware'],
      impact: 'Diproduksi dalam skala batch komersial dan didistribusikan ke PT Bestari.',
    },
    {
      id: 'personal-air-pump',
      title: 'Rekayasa Instrumen Personal Air Pump Presisi Tinggi',
      codeName: 'CTRL-PUMP-PID',
      badge: 'Closed-Loop PID + Encrypted OTA',
      summary:
        'Pompa sampel udara personal dengan kendali aliran closed-loop PID, ADC 16-bit, audio codec, dan pembaruan firmware nirkabel terenkripsi.',
      description:
        'Mengembangkan sistem kendali aliran udara closed-loop berbasis PID, akuisisi sinyal analog presisi tinggi menggunakan ADC 16-bit (ADS1115), sistem peringatan audio (ES8311), desain PCB pengisian daya kustom, serta pipeline pembaruan firmware nirkabel (Wi-Fi/BLE OTA) terenkripsi.',
      architectureHighlights: [
        'Algoritma kendali aliran udara closed-loop berbasis PID untuk menstabilkan laju hisap terhadap perubahan beban filter.',
        'Akuisisi sinyal analog berpresisi tinggi menggunakan ADC eksternal 16-bit (ADS1115) & pemantauan arus/daya (INA219/INA226).',
        'Integrasi audio codec rendah daya (ES8311) untuk sistem peringatan suara dan diagnostik status instrumen.',
        'Pipeline pembaruan firmware nirkabel (Wi-Fi/BLE Over-The-Air) terenkripsi yang terintegrasi dengan GitHub Actions CI/CD.',
      ],
      hardwareSpecs: [
        { label: 'Control Loop', value: 'Closed-Loop Discrete PID Controller' },
        { label: 'Analog Front-End', value: '16-bit Delta-Sigma ADC (ADS1115)' },
        { label: 'Audio & Power', value: 'ES8311 Audio Codec + Custom Charger PCB' },
        { label: 'Security', value: 'Encrypted Wi-Fi / BLE OTA Pipeline' },
      ],
      techStack: ['PID Control', 'ADS1115 (16-bit ADC)', 'ES8311 Audio', 'Encrypted OTA', 'BLE / Wi-Fi', 'GitHub Actions'],
      impact: 'Stabilitas laju aliran tinggi dengan kemudahan pembaruan firmware jarak jauh yang aman.',
    },
    {
      id: 'hybrid-bo-drl-mppt',
      title: 'Hybrid Bayesian Optimization & Deep Reinforcement Learning MPPT',
      codeName: 'RE-PV-MPPT26',
      badge: 'Riset Energi Terbarukan & JNTE',
      summary:
        'Algoritma optimasi cerdas pelacakan titik daya maksimum (MPPT) pada sistem fotovoltaik (PV) di bawah kondisi lingkungan dinamis.',
      description:
        'Riset Tesis Magister (S2) Teknik Elektro Spesialisasi Energi Terbarukan Universitas Telkom dan publikasi utama pada Jurnal Nasional Teknik Elektro (JNTE) Universitas Andalas mengenai penggabungan Bayesian Optimization (BO) dan Deep Reinforcement Learning (DRL) untuk meningkatkan efisiensi konversi daya sistem fotovoltaik (PV).',
      architectureHighlights: [
        'Kombinasi eksplorasi probabilistik Bayesian Optimization dengan adaptabilitas kebijakan Deep Reinforcement Learning (DRL).',
        'Konvergensi cepat menuju Global Maximum Power Point (GMPP) pada kondisi bayangan parsial (partial shading) dan perubahan iradiasi dinamis.',
        'Integrasi pemodelan dan simulasi sistem energi surya menggunakan PVSyst dengan pipeline Machine Learning dari data processing hingga deployment.',
        'Diterbitkan sebagai penulis utama pada Riset Energi Terbarukan & Sistem Fotovoltaik (JNTE Universitas Andalas).',
      ],
      hardwareSpecs: [
        { label: 'Specialization', value: 'Renewable Energy & Photovoltaic Systems' },
        { label: 'Algorithm', value: 'Hybrid Bayesian Optimization + DRL' },
        { label: 'Simulation & Power', value: 'PVSyst + Dynamic MPPT Control' },
        { label: 'Publication', value: 'JNTE Universitas Andalas (First Author)' },
      ],
      techStack: ['Renewable Energy', 'MPPT PV', 'Bayesian Optimization', 'Deep Reinforcement Learning', 'PVSyst'],
      impact: 'Tesis Magister Energi Terbarukan (IPK 3.60) & Penulis Utama JNTE Universitas Andalas.',
    },
  ],
  experiences: [
    {
      id: 'exp-artium',
      company: 'PT Artium Multikarya Indonesia',
      role: 'Embedded Systems & Electronics R&D Staff / Lead',
      period: '2024 – Sekarang (2 Tahun)',
      type: 'fulltime',
      highlights: [
        {
          title: 'Pengembangan Digital Flow Recorder (DFR25-A0) & HVAS',
          description:
            'Memimpin perancangan perangkat keras, desain PCB kustom, dan firmware untuk unit High Volume Air Sampler (HVAS) komersial, serta mengawal proses perakitan dan produksi batch komersial untuk distribusi ke mitra industri (PT Bestari).',
          tags: ['HVAS', 'DFR25-A0', 'Custom PCB', 'Batch Production'],
        },
        {
          title: 'Air Quality Monitoring System (AQMS) & Sertifikasi Regulasi',
          description:
            'Merancang arsitektur perangkat keras dan jaringan edge computing pada sistem pemantauan kualitas udara (termasuk unit AirScanner Pro dan Next-Gen Portable AQMS dengan pelacakan GPS, manajemen baterai MAX17048, serta telemetri MQTT) yang berhasil meraih sertifikasi konektivitas resmi dari Kementerian Lingkungan Hidup dan Kehutanan (KLH) pada Agustus 2025.',
          tags: ['AQMS', 'Sertifikasi KLH', 'Edge Computing', 'MQTT', 'MAX17048', 'GPS'],
        },
        {
          title: 'Rekayasa Instrumen Personal Air Pump',
          description:
            'Mengembangkan sistem kendali aliran udara closed-loop berbasis PID, akuisisi sinyal analog presisi tinggi menggunakan ADC 16-bit (ADS1115), sistem peringatan audio (ES8311), desain PCB pengisian daya kustom, serta pipeline pembaruan firmware nirkabel (Wi-Fi/BLE OTA) terenkripsi.',
          tags: ['PID Control', 'ADS1115 16-bit', 'ES8311 Audio', 'Encrypted OTA'],
        },
        {
          title: 'Integrasi Sensor & Antarmuka Grafis (GUI)',
          description:
            'Menstandarisasi arsitektur perangkat keras menggunakan mikrokontroler ESP32-S3 dengan PSRAM untuk eksekusi antarmuka grafis LVGL v8, mengintegrasikan sensor partikulat optik laser (PM1, PM2.5, PM10, TSP), sensor aliran tekanan diferensial (Omron D6F, seri ADP/AFM), monitor daya (INA219/INA226), PMIC (AXP2101), dan sensor lingkungan (BME280/AHT25) pada Portable Weather Station (AWS).',
          tags: ['ESP32-S3 PSRAM', 'LVGL v8', 'Omron D6F', 'INA219/INA226', 'AXP2101', 'BME280/AHT25'],
        },
        {
          title: 'Manajemen Siklus R&D & Kolaborasi Lintas Divisi',
          description:
            'Mengelola alur kerja tim R&D menggunakan metode Scrum (Miro), mengautomasi rilis firmware melalui CI/CD (GitHub Actions), serta berkoordinasi langsung dengan tim desain mekanikal CAD/CNC, perakitan produksi, dan backend/cloud server hingga pameran produk industri (Lab Indonesia – ICE BSD).',
          tags: ['Agile/Scrum (Miro)', 'GitHub Actions CI/CD', 'CAD/CNC', 'Lab Indonesia ICE BSD'],
        },
      ],
      activityPhotos: [
        {
          id: 'photo-artium-1',
          slotCode: 'DOC_ARTIUM // 01',
          title: 'Perakitan & Produksi Batch HVAS / DFR25-A0',
          caption: 'Dokumentasi perancangan PCB kustom, perakitan SMD, dan kalibrasi unit komersial HVAS untuk mitra industri (PT Bestari).',
          suggestedPath: '/images/dokumentasi/artium-hvas-dfr25.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-artium-2',
          slotCode: 'DOC_ARTIUM // 02',
          title: 'Pengujian & Sertifikasi Konektivitas AQMS KLH',
          caption: 'Dokumentasi integrasi unit AirScanner Pro & Next-Gen Portable AQMS saat uji konektivitas resmi Kementerian Lingkungan Hidup (Agustus 2025).',
          suggestedPath: '/images/dokumentasi/artium-aqms-klh.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-artium-3',
          slotCode: 'DOC_ARTIUM // 03',
          title: 'Pameran Industri Lab Indonesia – ICE BSD & GUI LVGL',
          caption: 'Dokumentasi demonstrasi instrumen Personal Air Pump, Portable Weather Station (AWS), dan pameran produk di Lab Indonesia ICE BSD.',
          suggestedPath: '/images/dokumentasi/artium-lab-indonesia.jpg',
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
          caption: 'Dokumentasi observasi teknis terhadap sistem proteksi, transformator daya, dan pemeliharaan gardu induk tegangan tinggi.',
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
          caption: 'Showcase hasil perancangan tata letak brosur komersial dan identitas visual merek untuk produk berorientasi ekspor.',
          suggestedPath: '/images/dokumentasi/wirausaha-aset-ekspor.jpg',
          imageUrl: '',
        },
        {
          id: 'photo-wirausaha-2',
          slotCode: 'DOC_CREATIVE // 02',
          title: 'Penyuntingan Foto Produk Komersial',
          caption: 'Dokumentasi hasil retouching dan komposisi visual produk digital menggunakan Adobe Photoshop untuk klien platform digital.',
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
      id: 'pub-jnte',
      venue: 'Riset Energi Terbarukan & Sistem Fotovoltaik (JNTE Universitas Andalas)',
      role: 'Penulis Utama',
      title:
        'Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions',
      date: '2026',
      tags: ['Renewable Energy', 'Bayesian Optimization', 'Deep Reinforcement Learning', 'MPPT PV Systems'],
    },
    {
      id: 'pub-edge-aqms',
      venue: 'Riset Edge Computing AQMS',
      role: 'Penulis Makalah',
      title:
        'Arsitektur Jaringan pada Antarmuka Grafis pada Perangkat Edge Computing untuk Air Quality Monitoring System',
      date: 'Juni 2026',
      tags: ['Edge Computing', 'AQMS', 'Network Architecture', 'Graphical User Interface'],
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
        'Manajemen & Pemantauan Daya Presisi (INA219/INA226, AXP2101, MAX17048)',
      ],
    },
    {
      id: 'skill-embedded',
      category: 'Embedded Systems & Firmware',
      code: 'MOD_02 // FW_ARCH',
      description: 'Arsitektur mikrokontroler real-time, GUI tertanam, dan protokol telemetri IoT.',
      skills: [
        'ESP32-S3 (PSRAM)',
        'FreeRTOS',
        'C/C++ (C++17)',
        'VS Code + PlatformIO',
        'Arduino IDE',
        'LVGL v8 GUI',
        'Encrypted OTA (Wi-Fi/BLE)',
        'MQTT',
        'LoRa (SX1262/SX1276)',
        'Multi-GNSS',
      ],
    },
    {
      id: 'skill-hardware',
      category: 'Hardware, PCB & Sensor Integration',
      code: 'MOD_03 // HW_PCB',
      description: 'Desain skematik & PCB multi-layer, akuisisi sinyal analog presisi, dan integrasi sensor industri.',
      skills: [
        'Desain Skematik & Layout PCB (EasyEDA)',
        'Perakitan & Debugging SMD',
        'ADC Presisi (ADS1115)',
        'Sensor Partikulat Laser & Aliran Udara (Omron D6F, ADP/AFM Series)',
        'Sensor Lingkungan (BME280, AHT25)',
        'RTC (DS3231, PCF85063)',
      ],
    },
    {
      id: 'skill-control',
      category: 'Sistem Kendali, Otomasi & AI',
      code: 'MOD_04 // CTRL_AI',
      description: 'Algoritma kendali sistem dinamis, optimasi cerdas berbasis AI, dan otomasi industri.',
      skills: [
        'PID Control',
        'Model Predictive Control (MPC / Explicit MPC)',
        'Machine Learning (Data Processing hingga Deployment)',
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
      category: 'Non-Teknis & Manajemen',
      code: 'MOD_06 // RND_MGT',
      description: 'Kepemimpinan siklus hidup produk R&D dan kolaborasi teknis lintas disiplin.',
      skills: [
        'Kepemimpinan Tim R&D',
        'Manajemen Proyek Agile/Scrum (Miro)',
        'Kerjasama Tim Lintas Disiplin',
        'Komitmen & Penyelesaian Masalah Teknis',
      ],
    },
  ],
};
