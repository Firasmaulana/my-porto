export type PageId = 'beranda' | 'pengalaman' | 'proyek' | 'akademik' | 'keahlian';

export interface RouteMeta {
  id: PageId;
  index: number;
  code: string;
  label: string;
  pageTitle: string;
  subtitle: string;
}

export const ROUTES: RouteMeta[] = [
  {
    id: 'beranda',
    index: 0,
    code: '01',
    label: 'Beranda',
    pageTitle: 'Beranda | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Profil Eksekutif & Ringkasan Karya',
  },
  {
    id: 'pengalaman',
    index: 1,
    code: '02',
    label: 'Pengalaman',
    pageTitle: 'Pengalaman Kerja | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Rekam Jejak Industri & Dokumentasi Kegiatan',
  },
  {
    id: 'proyek',
    index: 2,
    code: '03',
    label: 'Produk R&D',
    pageTitle: 'Produk R&D & Riset | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Instrumen Tersertifikasi & Sistem Kendali Cerdas',
  },
  {
    id: 'akademik',
    index: 3,
    code: '04',
    label: 'Akademik',
    pageTitle: 'Pendidikan, Publikasi & Lab | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Pendidikan, Jurnal Ilmiah & Organisasi Riset',
  },
  {
    id: 'keahlian',
    index: 4,
    code: '05',
    label: 'Keahlian',
    pageTitle: 'Keahlian & Kontak | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Matriks Kompetensi Teknis & Kolaborasi',
  },
];

export function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const match = ROUTES.find((r) => r.id === cleaned);
  return match ? match.id : 'beranda';
}
