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
  url?: string;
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
    'Mengembangkan solusi teknologi di bidang Energi Terbarukan dan Sistem Tertanam — mulai dari optimasi sistem panel surya hingga instrumen pemantauan kualitas udara.',
  contact: {
    phone: '+628112000137',
    whatsappUrl:
      'https://wa.me/628112000137?text=Halo%20Firas%2C%20saya%20tertarik%20untuk%20berdiskusi%20mengenai%20portofolio%20Anda.',
    email: 'Firas.maulana29@gmail.com',
    location: 'Garut',
    linkedinLabel: 'www.linkedin.com/in/firasmaulana21',
    linkedinUrl: 'https://www.linkedin.com/in/firasmaulana21',
  },
  summary:
    'Lulusan Magister (S2) Teknik Elektro spesialisasi Energi Terbarukan dan Sarjana (S1) Teknik Elektro spesialisasi Sistem Tertanam dari Universitas Telkom. Di bidang energi terbarukan dan kelistrikan, saya fokus pada simulasi sistem pembangkit surya (PVSyst), riset tesis S2 untuk optimasi efisiensi daya panel surya (MPPT) pada kondisi lingkungan dinamis, serta pengalaman kerja praktek distribusi tenaga listrik di PT PLN. Di bidang sistem tertanam dan IoT, saya memiliki 2 tahun pengalaman R&D industri dalam merancang perangkat keras elektronik, PCB kustom, dan perangkat lunak tertanam untuk instrumen pemantauan kualitas udara — meliputi AURA+ (AQMS PM), Digital Flow Recorder pada unit HVAS, serta prototipe New AQMS dan Personal Air Pump.',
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
      id: 'aura-plus-aqms-pm',
      title: 'AURA+ — Particulate Air Quality Monitoring System (AQMS PM)',
      codeName: 'SYS-AURA-PM',
      badge: 'Pemantauan Debu & Stasiun Cuaca',
      summary:
        'Perangkat pemantauan kualitas udara berbasis sensor partikulat debu (PM1 hingga TSP) dan stasiun cuaca yang dilengkapi fitur kalibrasi praktis, pencatatan data otomatis, koneksi aplikasi mobile, serta telemetri cloud.',
      description:
        'Mengembangkan perangkat lunak inti pada produk AURA+ (AQMS PM) untuk memantau konsentrasi partikulat udara dan parameter cuaca secara berkelanjutan. Sistem dirancang agar praktis dioperasikan di lapangan melalui fitur kalibrasi sensor yang mudah diatur, penyimpanan data otomatis, konektivitas aplikasi mobile, pengiriman data ke cloud, serta pembaruan perangkat lunak nirkabel.',
      architectureHighlights: [
        'Pemantauan 5 parameter partikulat debu (PM1.0, PM2.5, PM4.25, PM10, TSP) secara real-time untuk analisis kualitas udara lingkungan.',
        'Integrasi stasiun cuaca untuk memantau radiasi surya, indeks UV, kecepatan & arah angin, curah hujan, suhu, kelembapan, serta tekanan udara.',
        'Mendukung fitur kalibrasi lapangan yang praktis, pencatatan data harian otomatis, serta penyimpanan cadangan saat koneksi internet terputus.',
        'Pengiriman data otomatis ke server cloud, koneksi langsung ke aplikasi mobile, serta pembaruan perangkat lunak jarak jauh secara nirkabel (OTA).',
      ],
      hardwareSpecs: [
        { label: 'Fungsi Utama', value: 'Pemantauan Partikulat Udara (PM1 – TSP)' },
        { label: 'Parameter Cuaca', value: 'Suhu, Kelembapan, Angin, Hujan, UV & Tekanan' },
        { label: 'Konektivitas', value: 'Cloud Telemetry, Bluetooth & Wi-Fi' },
        { label: 'Pemeliharaan', value: 'Kalibrasi Lapangan, Auto-Logging & Wireless OTA' },
      ],
      techStack: ['AURA+ AQMS PM', 'Embedded Firmware', 'Weather Station', 'Cloud Telemetry', 'Mobile Connectivity', 'Wireless OTA'],
      impact: 'Instrumen pemantauan partikulat udara dan cuaca terpadu yang siap dioperasikan secara praktis di lapangan.',
    },
    {
      id: 'dfr25-hvas',
      title: 'Digital Flow Recorder (DFR25-A0) & High Volume Air Sampler (HVAS)',
      codeName: 'HW-DFR25-HVAS',
      badge: 'Instrumen HVAS & Custom PCB',
      summary:
        'Perancangan perangkat keras elektronika, desain skematik & layout PCB kustom, serta pemrograman firmware Digital Flow Recorder pada unit HVAS.',
      description:
        'Merancang perangkat keras elektronika, membuat desain skematik dan tata letak PCB kustom, serta memprogram firmware dan antarmuka grafis LVGL untuk instrumen Digital Flow Recorder (DFR25-A0) pada unit High Volume Air Sampler (HVAS).',
      architectureHighlights: [
        'Desain skematik dan tata letak PCB kustom menggunakan EasyEDA serta perakitan prototipe komponen SMD.',
        'Integrasi sensor aliran tekanan diferensial presisi tinggi untuk pencatatan laju aliran udara digital secara real-time.',
        'Pemrograman firmware real-time, antarmuka layar sentuh LVGL, kalibrasi pembacaan sensor aliran, serta pencatatan waktu nyata (RTC) presisi tinggi.',
        'Debugging perangkat keras dan firmware serta kolaborasi lintas divisi mekanikal (CAD/3D Printing) dan perakitan.',
      ],
      hardwareSpecs: [
        { label: 'Instrument ID', value: 'Digital Flow Recorder (DFR25-A0) & HVAS' },
        { label: 'Flow Sensing', value: 'Differential Pressure Airflow Sensor' },
        { label: 'GUI & Timekeeping', value: 'LVGL Touchscreen GUI + Industrial RTC' },
        { label: 'PCB & Assembly', value: 'Custom PCB Layout (EasyEDA) & SMD' },
      ],
      techStack: ['Embedded C++', 'EasyEDA PCB', 'LVGL GUI', 'Airflow Sensing', 'Industrial RTC', 'SMD Prototyping'],
      impact: 'Instrumen Digital Flow Recorder (DFR25-A0) terintegrasi penuh pada unit HVAS.',
    },
    {
      id: 'proto-new-aqms',
      title: 'Prototipe New AQMS & Portable Weather Station',
      codeName: 'PROTO-NEW-AQMS',
      badge: 'Prototipe AQMS Generasi Baru',
      summary:
        'Prototyping perangkat pemantauan kualitas udara & stasiun cuaca generasi baru dengan antarmuka layar sentuh LVGL, GPS, manajemen daya baterai, dan telemetri MQTT.',
      description:
        'Mengembangkan prototipe perangkat New AQMS (Next-Gen Air Quality Monitoring System) beserta dashboard antarmuka grafis layar sentuh LVGL, mengintegrasikan sensor parameter lingkungan dan cuaca portabel, pelacakan lokasi GPS, manajemen daya baterai, serta komunikasi telemetri MQTT.',
      architectureHighlights: [
        'Prototyping antarmuka grafis layar sentuh LVGL real-time untuk pemantauan parameter kualitas udara dan cuaca (cahaya, UV, angin, curah hujan, tekanan, suhu & kelembapan).',
        'Integrasi modul sensor lingkungan multi-parameter dan akuisisi data terstruktur berbasis FreeRTOS.',
        'Implementasi pelacakan lokasi GPS, manajemen pengisian & pemantauan daya baterai presisi, serta pemantauan konsumsi arus.',
        'Pengujian arsitektur telemetri MQTT dan koordinasi desain mekanikal enclosure untuk iterasi prototipe lapangan.',
      ],
      hardwareSpecs: [
        { label: 'Core Architecture', value: '32-bit Microcontroller + FreeRTOS' },
        { label: 'Display & UI', value: 'LVGL Embedded Touchscreen Dashboard' },
        { label: 'Sensing Suite', value: 'Air Quality & Portable Weather Sensors' },
        { label: 'Power & Connectivity', value: 'Battery Management, GPS, MQTT Telemetry' },
      ],
      techStack: ['New AQMS Prototype', 'C++17', 'FreeRTOS', 'LVGL GUI', 'Weather Station', 'MQTT & GPS'],
      impact: 'Prototipe fungsional AQMS & Weather Station generasi baru siap evaluasi integrasi lapangan.',
    },
    {
      id: 'personal-air-pump',
      title: 'Prototipe Instrumen Personal Air Pump Presisi Tinggi',
      codeName: 'PROTO-PUMP-PID',
      badge: 'Prototipe Closed-Loop PID + OTA',
      summary:
        'Prototyping sistem kendali aliran udara closed-loop berbasis PID, akuisisi sinyal analog 16-bit presisi tinggi, indikator peringatan audio, dan Wi-Fi/BLE OTA terenkripsi.',
      description:
        'Mengembangkan prototipe instrumen Personal Air Pump dengan sistem kendali aliran udara closed-loop berbasis algoritma PID, pembacaan sensor analog presisi tinggi menggunakan ADC 16-bit eksternal, layar sentuh pengaturan flow setpoint, sistem indikator peringatan audio terintegrasi, desain PCB pengisian daya kustom, serta fitur pembaruan firmware nirkabel (Wi-Fi/BLE OTA) terenkripsi.',
      architectureHighlights: [
        'Algoritma kendali aliran udara closed-loop berbasis PID untuk menjaga kestabilan laju aliran hisap pada berbagai beban filter.',
        'Pembacaan sensor analog presisi tinggi menggunakan ADC eksternal 16-bit dan modul pemantauan daya.',
        'Antarmuka layar sentuh untuk pengaturan flow setpoint, sistem indikator peringatan audio terintegrasi, serta desain PCB pengisian daya baterai kustom.',
        'Fitur pembaruan firmware nirkabel (Wi-Fi/BLE Over-The-Air) terenkripsi dan automasi rilis kode melalui GitHub Actions.',
      ],
      hardwareSpecs: [
        { label: 'Control Loop', value: 'Closed-Loop PID Algorithm' },
        { label: 'Analog Front-End', value: 'High-Precision 16-bit External ADC' },
        { label: 'Audio & Power', value: 'Audio Alert System + Custom Charger PCB' },
        { label: 'Firmware Update', value: 'Encrypted Wi-Fi / BLE OTA' },
      ],
      techStack: ['PID Control', '16-bit Precision ADC', 'LVGL Setpoint UI', 'Encrypted OTA', 'BLE / Wi-Fi', 'GitHub Actions'],
      impact: 'Prototipe Personal Air Pump dengan kendali aliran presisi tinggi dan pembaruan firmware terenkripsi.',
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
          title: 'Pengembangan AURA+ (AQMS PM) & Stasiun Cuaca',
          description:
            'Mengembangkan perangkat lunak inti produk AURA+ (AQMS PM) untuk pemantauan partikulat udara (PM1 hingga TSP) dan stasiun cuaca, lengkap dengan fitur kalibrasi lapangan, penyimpanan data otomatis, telemetri cloud, koneksi aplikasi mobile, serta pembaruan perangkat lunak nirkabel.',
          tags: ['AURA+ (AQMS PM)', 'Weather Station', 'Cloud Telemetry', 'Mobile Connectivity', 'Wireless OTA'],
        },
        {
          title: 'Pengembangan Digital Flow Recorder (DFR25-A0) & HVAS',
          description:
            'Merancang perangkat keras elektronika, membuat desain skematik dan tata letak PCB kustom, serta memprogram firmware dan antarmuka layar sentuh LVGL untuk instrumen Digital Flow Recorder pada unit High Volume Air Sampler (HVAS).',
          tags: ['DFR25-A0', 'HVAS', 'Custom PCB (EasyEDA)', 'LVGL GUI'],
        },
        {
          title: 'Prototyping New AQMS & Portable Weather Station',
          description:
            'Mengembangkan prototipe New AQMS dengan antarmuka grafis layar sentuh LVGL, mengintegrasikan sensor lingkungan & cuaca portabel (cahaya, UV, angin, curah hujan, suhu, kelembapan, tekanan), pelacakan GPS, manajemen daya baterai, serta komunikasi telemetri MQTT.',
          tags: ['New AQMS Prototype', 'LVGL GUI', 'Weather Station', 'Power Management', 'MQTT & GPS'],
        },
        {
          title: 'Prototyping Instrumen Personal Air Pump',
          description:
            'Mengembangkan prototipe sistem kendali aliran udara closed-loop berbasis algoritma PID, pembacaan sensor analog presisi tinggi menggunakan ADC 16-bit eksternal, indikator peringatan audio terintegrasi, desain PCB pengisian daya kustom, serta fitur pembaruan firmware nirkabel (Wi-Fi/BLE OTA) terenkripsi.',
          tags: ['Personal Air Pump', 'PID Control', '16-bit Precision ADC', 'Encrypted OTA'],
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
      role: 'Photoshop Manipulation & Photo Editor',
      period: '2021 – Sekarang',
      type: 'freelance',
      highlights: [
        {
          title: 'Photoshop Manipulation, Poster Film & Visual Fantasi',
          description:
            'Menyediakan jasa penyuntingan foto kreatif dan manipulasi gambar menggunakan Adobe Photoshop sesuai permintaan pelanggan — mencakup pembuatan poster bergaya film, komposisi sinematik, serta karya visual bertema fantasi lainnya.',
          tags: ['Adobe Photoshop', 'Photo Manipulation', 'Movie Poster Art', 'Fantasy Compositing'],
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
      id: 'pub-al-air-battery',
      venue: 'Jurnal Serambi Engineering — Vol. 10, No. 2 (Hal. 13113–13118)',
      role: 'Publikasi Jurnal Ilmiah',
      title: 'Analisis Pengaruh Elektrolit NaCl Pada Baterai Aluminum-Udara Terhadap Tegangan dan Arus',
      date: 'April 2025',
      note: 'Integrasi baterai aluminium-udara dengan panel surya pada larutan NaCl 24 g/L menghasilkan keluaran 14,10 V dan 19,10 mA.',
      url: 'https://jse.serambimekkah.id/index.php/jse/article/view/594',
      tags: ['Renewable Energy', 'Aluminum-Air Battery', 'Solar Panel', 'NaCl Electrolyte'],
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
      activityPhotos: [
        {
          id: 'photo-aptrg-1',
          slotCode: 'DOC_LAB_APTRG // 01',
          title: 'Uji Lapangan & Fabrikasi UAV Fixed-Wing (KRTI)',
          caption:
            'Dokumentasi tim LAB APTRG bersama armada prototipe pesawat UAV Fixed-wing pada sesi pengujian lapangan di FASI Jabar Aeromodelling.',
          suggestedPath: '/images/dokumentasi/internship-aptrg.jpeg',
          imageUrl: '/images/dokumentasi/internship-aptrg.jpeg',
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
    'Building practical engineering solutions across Renewable Energy and Embedded Systems — from solar photovoltaic optimization to air quality monitoring instruments.',
  contact: {
    phone: '+628112000137',
    whatsappUrl:
      'https://wa.me/628112000137?text=Hello%20Firas%2C%20I%20would%20like%20to%20connect%20regarding%20your%20engineering%20portfolio.',
    email: 'Firas.maulana29@gmail.com',
    location: 'Garut, Indonesia',
    linkedinLabel: 'www.linkedin.com/in/firasmaulana21',
    linkedinUrl: 'https://www.linkedin.com/in/firasmaulana21',
  },
  summary:
    'Master of Electrical Engineering graduate specializing in Renewable Energy and Bachelor of Electrical Engineering graduate specializing in Embedded Systems from Telkom University. In renewable energy and power systems, I focus on solar photovoltaic system simulation (PVSyst), Master’s thesis research on PV power efficiency optimization (MPPT) under dynamic weather conditions, and power distribution fieldwork at PT PLN. In embedded systems and IoT, I bring 2 years of industrial R&D experience designing electronic hardware, custom PCBs, and embedded software for environmental monitoring instruments — including AURA+ (AQMS PM), the HVAS Digital Flow Recorder, and prototypes for New AQMS and Personal Air Pump.',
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
      id: 'aura-plus-aqms-pm',
      title: 'AURA+ — Particulate Air Quality Monitoring System (AQMS PM)',
      codeName: 'SYS-AURA-PM',
      badge: 'Particulate & Weather Monitoring',
      summary:
        'Particulate air quality monitoring system (PM1 to TSP) and weather station featuring practical field calibration, automated data logging, mobile app connectivity, and cloud telemetry.',
      description:
        'Developed the core embedded software for AURA+ (AQMS PM) to continuously monitor airborne particulate levels and environmental weather parameters. Built for reliable field operation with straightforward sensor calibration, automated daily data logging, mobile app integration, cloud telemetry, and wireless software updates.',
      architectureHighlights: [
        'Real-time monitoring of 5 airborne particulate fractions (PM1.0, PM2.5, PM4.25, PM10, TSP) for environmental air quality analysis.',
        'Integrated weather station measuring solar radiation, UV index, wind speed & direction, rainfall, temperature, humidity, and barometric pressure.',
        'Supports user-friendly field calibration, automated daily data logging, and resilient offline data backup during network outages.',
        'Automated cloud data transmission, direct mobile app connectivity, and wireless over-the-air (OTA) software updates.',
      ],
      hardwareSpecs: [
        { label: 'Core Function', value: 'Particulate Air Quality Monitoring (PM1 – TSP)' },
        { label: 'Weather Metrics', value: 'Temp, Humidity, Wind, Rain, UV & Pressure' },
        { label: 'Connectivity', value: 'Cloud Telemetry, Bluetooth & Wi-Fi' },
        { label: 'Maintainability', value: 'Field Calibration, Auto-Logging & Wireless OTA' },
      ],
      techStack: ['AURA+ AQMS PM', 'Embedded Firmware', 'Weather Station', 'Cloud Telemetry', 'Mobile Connectivity', 'Wireless OTA'],
      impact: 'Integrated particulate air quality and weather monitoring instrument designed for practical field deployment.',
    },
    {
      id: 'dfr25-hvas',
      title: 'Digital Flow Recorder (DFR25-A0) & High Volume Air Sampler (HVAS)',
      codeName: 'HW-DFR25-HVAS',
      badge: 'HVAS Instrument & Custom PCB',
      summary:
        'Electronics hardware engineering, custom PCB schematic & layout design, and embedded firmware for the HVAS Digital Flow Recorder.',
      description:
        'Designed the electronics hardware, created custom PCB schematics and layouts, and programmed real-time firmware and LVGL touchscreen UI for the Digital Flow Recorder (DFR25-A0) instrument integrated into High Volume Air Sampler (HVAS) units.',
      architectureHighlights: [
        'Authored custom PCB schematics and layouts using EasyEDA and carried out SMD prototype assembly.',
        'Integrated high-precision differential pressure airflow sensors for accurate real-time digital volumetric flow logging.',
        'Programmed real-time firmware, LVGL touchscreen interface, sensor calibration routines, and high-precision industrial RTC timestamping.',
        'Executed hardware/firmware debugging while collaborating with mechanical (CAD/3D Printing) and assembly teams.',
      ],
      hardwareSpecs: [
        { label: 'Instrument ID', value: 'Digital Flow Recorder (DFR25-A0) & HVAS' },
        { label: 'Flow Sensing', value: 'Differential Pressure Airflow Sensor' },
        { label: 'GUI & Timekeeping', value: 'LVGL Touchscreen GUI + Industrial RTC' },
        { label: 'PCB & Assembly', value: 'Custom PCB Layout (EasyEDA) & SMD' },
      ],
      techStack: ['Embedded C++', 'EasyEDA PCB', 'LVGL GUI', 'Airflow Sensing', 'Industrial RTC', 'SMD Prototyping'],
      impact: 'Digital Flow Recorder (DFR25-A0) fully integrated into commercial HVAS units.',
    },
    {
      id: 'proto-new-aqms',
      title: 'New AQMS & Portable Weather Station Prototype',
      codeName: 'PROTO-NEW-AQMS',
      badge: 'Next-Gen AQMS Prototype',
      summary:
        'Prototyping a next-generation air quality & weather monitoring instrument featuring an LVGL touchscreen UI, GPS tracking, precision battery management, and MQTT telemetry.',
      description:
        'Developed the next-generation New AQMS prototype and its real-time LVGL touchscreen graphical dashboard, integrating portable weather and environmental sensor suites, GPS tracking, precision battery management, and MQTT telemetry.',
      architectureHighlights: [
        'Prototyped a responsive LVGL touchscreen dashboard displaying live air quality and weather parameters (light, UV, wind, rainfall, pressure, temperature & humidity).',
        'Integrated multi-parameter environmental sensing pipelines running deterministically on FreeRTOS.',
        'Implemented GPS location tracking, battery charge/fuel-gauge management, and integrated current monitoring.',
        'Validated MQTT telemetry streams and coordinated enclosure ergonomics with the mechanical team for field prototype iterations.',
      ],
      hardwareSpecs: [
        { label: 'Core Architecture', value: '32-bit Microcontroller + FreeRTOS' },
        { label: 'Display & UI', value: 'LVGL Embedded Touchscreen Dashboard' },
        { label: 'Sensing Suite', value: 'Air Quality & Portable Weather Sensors' },
        { label: 'Power & Connectivity', value: 'Battery Management, GPS, MQTT Telemetry' },
      ],
      techStack: ['New AQMS Prototype', 'C++17', 'FreeRTOS', 'LVGL GUI', 'Weather Station', 'MQTT & GPS'],
      impact: 'Functional next-gen AQMS & Portable Weather Station prototype ready for field integration trials.',
    },
    {
      id: 'personal-air-pump',
      title: 'High-Precision Personal Air Pump Prototype',
      codeName: 'PROTO-PUMP-PID',
      badge: 'Closed-Loop PID + Encrypted OTA Prototype',
      summary:
        'Prototyping closed-loop PID airflow control, high-precision 16-bit analog acquisition, audio alert system, custom charger PCB, and encrypted Wi-Fi/BLE OTA.',
      description:
        'Engineered a Personal Air Pump instrument prototype featuring closed-loop PID airflow regulation, high-precision 16-bit external ADC analog sensing, a touchscreen flow-rate setpoint UI, an integrated audio warning system, custom battery charging PCB, and encrypted wireless firmware updates (Wi-Fi/BLE OTA).',
      architectureHighlights: [
        'Developed a closed-loop PID airflow controller to stabilize intake flow rates under varying filter loads.',
        'Implemented high-precision 16-bit external ADC analog acquisition alongside precision power monitoring.',
        'Built a touchscreen setpoint selector, integrated audio alert subsystem, and custom battery charging PCB.',
        'Built encrypted Wi-Fi/BLE Over-The-Air (OTA) firmware updates automated via GitHub Actions CI/CD.',
      ],
      hardwareSpecs: [
        { label: 'Control Loop', value: 'Closed-Loop PID Algorithm' },
        { label: 'Analog Front-End', value: 'High-Precision 16-bit External ADC' },
        { label: 'Audio & Power', value: 'Audio Alert System + Custom Charger PCB' },
        { label: 'Firmware Update', value: 'Encrypted Wi-Fi / BLE OTA' },
      ],
      techStack: ['PID Control', '16-bit Precision ADC', 'LVGL Setpoint UI', 'Encrypted OTA', 'BLE / Wi-Fi', 'GitHub Actions'],
      impact: 'High-stability Personal Air Pump prototype backed by secure encrypted wireless firmware updates.',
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
          title: 'AURA+ (AQMS PM) & Weather Station Development',
          description:
            'Developed the core embedded software for AURA+ (AQMS PM) monitoring airborne particulate levels (PM1 to TSP) and weather station parameters, complete with practical field calibration, automated data logging, cloud telemetry, mobile app connectivity, and wireless software updates.',
          tags: ['AURA+ (AQMS PM)', 'Weather Station', 'Cloud Telemetry', 'Mobile Connectivity', 'Wireless OTA'],
        },
        {
          title: 'Digital Flow Recorder (DFR25-A0) & HVAS Development',
          description:
            'Designed electronics hardware, authored custom PCB schematics and layouts, and programmed embedded firmware and LVGL touchscreen UI for the Digital Flow Recorder instrument inside High Volume Air Sampler (HVAS) units.',
          tags: ['DFR25-A0', 'HVAS', 'Custom PCB (EasyEDA)', 'LVGL GUI'],
        },
        {
          title: 'New AQMS & Portable Weather Station Prototyping',
          description:
            'Prototyped the next-generation New AQMS unit with a real-time LVGL touchscreen graphical dashboard, integrating portable environmental and weather sensors (light, UV, wind, rainfall, temperature, humidity, pressure), GPS tracking, precision battery management, and MQTT telemetry.',
          tags: ['New AQMS Prototype', 'LVGL GUI', 'Weather Station', 'Power Management', 'MQTT & GPS'],
        },
        {
          title: 'Personal Air Pump Instrument Prototyping',
          description:
            'Prototyped closed-loop PID airflow control, high-precision 16-bit external ADC sensing, integrated audio warning indicators, custom battery charging PCB layout, and encrypted Wi-Fi/BLE Over-The-Air (OTA) firmware updates.',
          tags: ['Personal Air Pump', 'PID Control', '16-bit Precision ADC', 'Encrypted OTA'],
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
      role: 'Photoshop Manipulation & Photo Editor',
      period: '2021 – Present',
      type: 'freelance',
      highlights: [
        {
          title: 'Photoshop Manipulation, Movie Posters & Fantasy Artwork',
          description:
            'Provided tailored photo manipulation and digital compositing services using Adobe Photoshop — crafting cinematic movie-style posters, surreal edits, and custom fantasy visual artwork for clients.',
          tags: ['Adobe Photoshop', 'Photo Manipulation', 'Movie Poster Art', 'Fantasy Compositing'],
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
      id: 'pub-al-air-battery',
      venue: 'Jurnal Serambi Engineering — Vol. 10, No. 2 (pp. 13113–13118)',
      role: 'Peer-Reviewed Journal',
      title: 'Analisis Pengaruh Elektrolit NaCl Pada Baterai Aluminum-Udara Terhadap Tegangan dan Arus',
      date: 'April 2025',
      note: 'Solar-coupled aluminum-air battery with 24 g/L NaCl electrolyte achieved 14.10 V and 19.10 mA DC output.',
      url: 'https://jse.serambimekkah.id/index.php/jse/article/view/594',
      tags: ['Renewable Energy', 'Aluminum-Air Battery', 'Solar Panel', 'NaCl Electrolyte'],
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
      activityPhotos: [
        {
          id: 'photo-aptrg-1',
          slotCode: 'DOC_LAB_APTRG // 01',
          title: 'Fixed-Wing UAV Fabrication & Field Testing (KRTI)',
          caption:
            'LAB APTRG team alongside fabricated Fixed-wing UAV aircraft prototypes during field testing at FASI Jabar Aeromodelling.',
          suggestedPath: '/images/dokumentasi/internship-aptrg.jpeg',
          imageUrl: '/images/dokumentasi/internship-aptrg.jpeg',
        },
      ],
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
