import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://firasmaulanalasidi.vercel.app';
const templatePath = path.join(DIST_DIR, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('[prerender] dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');

const NAV_HTML = `
  <nav aria-label="Utama">
    <a href="/">Beranda</a> |
    <a href="/pengalaman">Pengalaman Kerja</a> |
    <a href="/proyek">Produk &amp; Prototipe R&amp;D</a> |
    <a href="/akademik">Akademik &amp; Publikasi</a> |
    <a href="/keahlian">Keahlian &amp; Kontak</a> |
    <a href="/cv/CV-Firas-Maulana-Lasidi.pdf">Unduh CV (PDF)</a>
  </nav>
`;

const ROUTE_CONFIGS = [
  {
    routePath: '/',
    filePath: path.join(DIST_DIR, 'index.html'),
    title: 'Firas Maulana Lasidi, S.T., M.T. — Embedded Systems & Renewable Energy Engineer',
    description:
      'Portofolio resmi Firas Maulana Lasidi, S.T., M.T. (Firas Maulana) — Magister Teknik Elektro (Energi Terbarukan) Universitas Telkom & Embedded Systems / IoT R&D Engineer dari Garut. Pengalaman R&D AURA+, HVAS, New AQMS, Personal Air Pump, simulasi PVSyst, dan riset optimasi MPPT panel surya.',
    breadcrumbName: 'Beranda',
    bodyHtml: `
      <main>
        ${NAV_HTML}
        <h1>Firas Maulana Lasidi, S.T., M.T.</h1>
        <p><strong>Embedded Systems &amp; IoT R&amp;D Engineer | Magister Teknik Elektro (Spesialisasi Energi Terbarukan)</strong> — Garut, Indonesia</p>
        <p>Lulusan Magister (S2) Teknik Elektro spesialisasi Energi Terbarukan (IPK 3.60/4.00) dan Sarjana (S1) Teknik Elektro spesialisasi Sistem Tertanam (IPK 3.49/4.00) dari Universitas Telkom. Di bidang energi terbarukan dan kelistrikan, Firas Maulana Lasidi berfokus pada simulasi sistem pembangkit surya (PVSyst), riset tesis S2 optimasi efisiensi daya panel surya (MPPT), serta pengalaman kerja praktek distribusi tenaga listrik di PT PLN. Di bidang sistem tertanam dan IoT, ia memiliki 2 tahun pengalaman R&amp;D industri pada pengembangan AURA+ (AQMS PM), Digital Flow Recorder (DFR25-A0) untuk HVAS, serta prototipe New AQMS dan Personal Air Pump.</p>
        <ul>
          <li>2 Tahun Pengalaman Kerja Profesional — R&amp;D Embedded Systems, Elektronika &amp; IoT</li>
          <li>IPK 3.60 / 4.00 — Magister (S2) Teknik Elektro, Spesialisasi Energi Terbarukan, Universitas Telkom</li>
          <li>IPK 3.49 / 4.00 — Sarjana (S1) Teknik Elektro, Spesialisasi Sistem Tertanam, Universitas Telkom</li>
        </ul>
      </main>
    `,
  },
  {
    routePath: '/pengalaman',
    filePath: path.join(DIST_DIR, 'pengalaman', 'index.html'),
    title: 'Pengalaman Kerja | Firas Maulana Lasidi, S.T., M.T.',
    description:
      'Rekam jejak pengalaman kerja profesional Firas Maulana Lasidi (Firas Maulana) sebagai R&D Staff Embedded Systems & Electronics di PT Artium Multikarya Indonesia, Kerja Praktek PT PLN (Persero) UP3 Bandung, serta Photoshop Manipulation.',
    breadcrumbName: 'Pengalaman Kerja',
    bodyHtml: `
      <main>
        ${NAV_HTML}
        <h1>Pengalaman Kerja Profesional — Firas Maulana Lasidi, S.T., M.T.</h1>
        <article>
          <h2>PT Artium Multikarya Indonesia — Research &amp; Development (R&amp;D) Staff, Embedded Systems &amp; Electronics (2024 – Sekarang)</h2>
          <ul>
            <li><strong>Pengembangan AURA+ (AQMS PM) &amp; Stasiun Cuaca:</strong> Mengembangkan perangkat lunak inti produk AURA+ untuk pemantauan partikulat udara (PM1 hingga TSP) dan stasiun cuaca, fitur kalibrasi lapangan, penyimpanan data otomatis, telemetri cloud, koneksi aplikasi mobile, serta pembaruan perangkat lunak nirkabel.</li>
            <li><strong>Pengembangan Digital Flow Recorder (DFR25-A0) &amp; HVAS:</strong> Merancang perangkat keras elektronika, desain skematik dan tata letak PCB kustom, serta pemrograman firmware dan antarmuka layar sentuh LVGL untuk High Volume Air Sampler (HVAS).</li>
            <li><strong>Prototyping New AQMS &amp; Portable Weather Station:</strong> Mengembangkan prototipe New AQMS dengan antarmuka layar sentuh LVGL, sensor cuaca &amp; lingkungan, pelacakan GPS, manajemen daya baterai, dan telemetri MQTT.</li>
            <li><strong>Prototyping Instrumen Personal Air Pump:</strong> Mengembangkan prototipe kendali aliran udara closed-loop PID, pembacaan sensor analog presisi tinggi, indikator audio, desain PCB pengisian daya kustom, dan pembaruan firmware OTA nirkabel.</li>
          </ul>
        </article>
        <article>
          <h2>PT PLN (Persero) UP3 Bandung — Kerja Praktek (Intern)</h2>
          <p>Berkontribusi dalam penyeimbangan beban di gardu distribusi serta observasi lapangan terhadap penyeimbangan dan pemeliharaan gardu induk.</p>
        </article>
        <article>
          <h2>Wirausaha Mandiri — Photoshop Manipulation &amp; Photo Editor (2021 – Sekarang)</h2>
          <p>Menyediakan jasa penyuntingan foto kreatif dan manipulasi gambar menggunakan Adobe Photoshop mencakup poster film, komposisi sinematik, dan karya visual fantasi.</p>
        </article>
      </main>
    `,
  },
  {
    routePath: '/proyek',
    filePath: path.join(DIST_DIR, 'proyek', 'index.html'),
    title: 'Produk & Prototipe R&D | Firas Maulana Lasidi, S.T., M.T.',
    description:
      'Daftar produk dan prototipe R&D yang dikembangkan Firas Maulana Lasidi: AURA+ (AQMS PM), Digital Flow Recorder (DFR25-A0) untuk HVAS, Prototipe New AQMS, dan Prototipe Personal Air Pump berbasis kendali PID.',
    breadcrumbName: 'Produk & Prototipe R&D',
    bodyHtml: `
      <main>
        ${NAV_HTML}
        <h1>Produk &amp; Prototipe R&amp;D — Firas Maulana Lasidi, S.T., M.T.</h1>
        <article>
          <h2>AURA+ — Particulate Air Quality Monitoring System (AQMS PM)</h2>
          <p>Perangkat pemantauan kualitas udara berbasis sensor partikulat debu (PM1 hingga TSP) dan stasiun cuaca yang dilengkapi fitur kalibrasi praktis, pencatatan data otomatis, koneksi aplikasi mobile, telemetri cloud, serta pembaruan perangkat lunak nirkabel (OTA).</p>
        </article>
        <article>
          <h2>Digital Flow Recorder (DFR25-A0) &amp; High Volume Air Sampler (HVAS)</h2>
          <p>Perancangan perangkat keras elektronika, desain skematik &amp; layout PCB kustom (EasyEDA), perakitan SMD, dan pemrograman firmware serta antarmuka layar sentuh LVGL untuk pencatatan laju aliran udara digital pada unit HVAS.</p>
        </article>
        <article>
          <h2>Prototipe New AQMS &amp; Portable Weather Station</h2>
          <p>Prototyping perangkat pemantauan kualitas udara &amp; stasiun cuaca generasi baru dengan antarmuka layar sentuh LVGL, GPS, manajemen daya baterai, dan telemetri MQTT.</p>
        </article>
        <article>
          <h2>Prototipe Instrumen Personal Air Pump Presisi Tinggi</h2>
          <p>Prototyping sistem kendali aliran udara closed-loop berbasis algoritma PID, akuisisi sinyal analog 16-bit presisi tinggi, indikator peringatan audio, PCB pengisian daya kustom, dan Wi-Fi/BLE OTA terenkripsi.</p>
        </article>
      </main>
    `,
  },
  {
    routePath: '/akademik',
    filePath: path.join(DIST_DIR, 'akademik', 'index.html'),
    title: 'Pendidikan, Publikasi & Lab | Firas Maulana Lasidi, S.T., M.T.',
    description:
      'Riwayat pendidikan S2 Energi Terbarukan & S1 Sistem Tertanam Universitas Telkom, 3 publikasi jurnal ilmiah (Emitor & Jurnal Serambi Engineering), serta pengalaman Lab Sensor & Aktuator dan LAB APTRG milik Firas Maulana Lasidi.',
    breadcrumbName: 'Akademik & Publikasi',
    bodyHtml: `
      <main>
        ${NAV_HTML}
        <h1>Pendidikan, Publikasi Jurnal &amp; Laboratorium — Firas Maulana Lasidi, S.T., M.T.</h1>
        <section>
          <h2>Pendidikan Formal</h2>
          <ul>
            <li><strong>Universitas Telkom — S2 Teknik Elektro (M.T.)</strong>, Spesialisasi Energi Terbarukan, IPK 3.60/4.00 (Agustus 2024 – Juli 2026). Tesis: Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions.</li>
            <li><strong>Universitas Telkom — S1 Teknik Elektro (S.T.)</strong>, Spesialisasi Sistem Tertanam, IPK 3.49/4.00 (Agustus 2020 – Agustus 2024). Tugas Akhir: Sistem Gerbang Otomatis dengan Teknologi Pengenalan Pelat Nomor Kendaraan dan Wajah Pengendara (Akurasi Uji: 96,67%).</li>
            <li><strong>SMA Negeri 1 Garut</strong> (Juli 2017 – Juni 2020).</li>
          </ul>
        </section>
        <section>
          <h2>Publikasi Jurnal Ilmiah (3 Artikel)</h2>
          <ul>
            <li><em>Hybrid Bayesian Optimization and Deep Reinforcement Learning for Enhanced MPPT in PV Systems Under Dynamic Conditions</em> — Emitor: Jurnal Teknik Elektro, Vol. 26, No. 2 (Juli 2026).</li>
            <li><em>Analisis Pengaruh Elektrolit NaCl Pada Baterai Aluminum-Udara Terhadap Tegangan dan Arus</em> — Jurnal Serambi Engineering, Vol. 10, No. 2, Hal. 13113–13118 (April 2025). <a href="https://jse.serambimekkah.id/index.php/jse/article/view/594">Baca Jurnal</a></li>
            <li><em>Implementasi Sistem Gerbang Otomatis dengan Perpaduan Teknologi Pengenalan Pelat Nomor Kendaraan dan Pengenalan Wajah</em> — Jurnal Serambi Engineering, Vol. 9, No. 4 (Oktober 2024).</li>
          </ul>
        </section>
        <section>
          <h2>Laboratorium &amp; Kelompok Riset</h2>
          <ul>
            <li><strong>Laboratorium Sensor dan Aktuator, Universitas Telkom</strong> — Divisi Keilmuan &amp; Asisten Praktikum.</li>
            <li><strong>LAB APTRG (Aeromodelling and Payload Telemetry Research Group), Universitas Telkom</strong> — Magang Divisi Mekanik (Desain UAV SOLIDWORKS &amp; fabrikasi Fixed-wing KRTI).</li>
          </ul>
        </section>
      </main>
    `,
  },
  {
    routePath: '/keahlian',
    filePath: path.join(DIST_DIR, 'keahlian', 'index.html'),
    title: 'Keahlian & Kontak | Firas Maulana Lasidi, S.T., M.T.',
    description:
      'Matriks keahlian teknis Firas Maulana Lasidi (Energi Terbarukan, PVSyst, MPPT, Embedded Systems, PCB Design, PID/MPC, Machine Learning, Computer Vision, PLC) serta kontak resmi email, WhatsApp, dan LinkedIn.',
    breadcrumbName: 'Keahlian & Kontak',
    bodyHtml: `
      <main>
        ${NAV_HTML}
        <h1>Matriks Keahlian &amp; Kontak — Firas Maulana Lasidi, S.T., M.T.</h1>
        <ul>
          <li><strong>Energi Terbarukan &amp; Sistem Tenaga:</strong> Optimasi MPPT Sistem Fotovoltaik (PV), Simulasi PVSyst, Kelistrikan Arus Kuat &amp; Arus Lemah, Manajemen &amp; Pemantauan Daya Presisi.</li>
          <li><strong>Embedded Systems &amp; Firmware:</strong> Mikrokontroler 32-bit, FreeRTOS, C/C++ (C++17), PlatformIO, LVGL GUI, Encrypted OTA (Wi-Fi/BLE), MQTT, LoRa, Multi-GNSS.</li>
          <li><strong>Hardware, PCB &amp; Sensor Integration:</strong> Desain Skematik &amp; Layout PCB (EasyEDA), Perakitan &amp; Debugging Prototipe SMD, ADC Presisi, Sensor Partikulat Laser &amp; Aliran Udara, Sensor Lingkungan, RTC.</li>
          <li><strong>Sistem Kendali, Otomasi &amp; AI:</strong> PID Control, Model Predictive Control (MPC), Machine Learning, Computer Vision, Bayesian Optimization, Deep Reinforcement Learning (DRL), PLC (CX-Programmer, CX-Designer).</li>
          <li><strong>Rekayasa Perangkat Lunak &amp; Fabrikasi Digital:</strong> Git &amp; GitHub Actions (CI/CD), Firebase, SOLIDWORKS, 3D Printing &amp; Desktop CNC Prototyping, Adobe Photoshop.</li>
        </ul>
        <p>Kontak resmi: <a href="mailto:Firas.maulana29@gmail.com">Firas.maulana29@gmail.com</a> | LinkedIn: <a href="https://www.linkedin.com/in/firasmaulana21">linkedin.com/in/firasmaulana21</a> | Garut, Indonesia.</p>
      </main>
    `,
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

for (const cfg of ROUTE_CONFIGS) {
  const fullUrl = `${BASE_URL}${cfg.routePath}`;
  let html = baseHtml;

  // Update <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(cfg.title)}</title>`);

  // Update meta description
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${escapeAttr(cfg.description)}" />`
  );

  // Update canonical
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${fullUrl}" />`
  );

  // Update og:url, og:title, og:description, twitter:title, twitter:description
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${fullUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:title" content="${escapeAttr(cfg.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${escapeAttr(cfg.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeAttr(cfg.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:description" content="${escapeAttr(cfg.description)}" />`
  );

  // Add per-route BreadcrumbList JSON-LD for sub-pages
  if (cfg.routePath !== '/') {
    const breadcrumbLd = `
    <script type="application/ld+json">
      ${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Firas Maulana Lasidi', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: cfg.breadcrumbName, item: fullUrl },
        ],
      })}
    </script>`;
    html = html.replace('</head>', `${breadcrumbLd}\n  </head>`);
  }

  // Inject visible semantic HTML inside <div id="root"> (replaced cleanly on React mount).
  // Kept visible (no hidden/sr-only styles) so Googlebot & AI crawlers index 100% honestly without cloaking signals.
  const preRenderedShell = `<div id="root"><div style="max-width:72rem;margin:0 auto;padding:3rem 1.5rem;font-family:Inter,system-ui,sans-serif;line-height:1.65;">${cfg.bodyHtml.trim()}</div></div>`;
  html = html.replace('<div id="root"></div>', preRenderedShell);

  fs.mkdirSync(path.dirname(cfg.filePath), { recursive: true });
  fs.writeFileSync(cfg.filePath, html, 'utf8');
  console.log(`[prerender] Wrote ${path.relative(DIST_DIR, cfg.filePath)} -> ${fullUrl}`);
}
