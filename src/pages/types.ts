export type PageId = 'beranda' | 'pengalaman' | 'proyek' | 'akademik' | 'keahlian';

export interface RouteMeta {
  id: PageId;
  path: string;
  index: number;
  code: string;
  label: string;
  pageTitle: string;
  subtitle: string;
}

export const ROUTES: RouteMeta[] = [
  {
    id: 'beranda',
    path: '/',
    index: 0,
    code: '01',
    label: 'Beranda',
    pageTitle: 'Firas Maulana Lasidi, S.T., M.T. — Embedded Systems & Renewable Energy Engineer',
    subtitle: 'Profil Eksekutif & Ringkasan Karya',
  },
  {
    id: 'pengalaman',
    path: '/pengalaman',
    index: 1,
    code: '02',
    label: 'Pengalaman',
    pageTitle: 'Pengalaman Kerja | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Rekam Jejak Industri & Dokumentasi Kegiatan',
  },
  {
    id: 'proyek',
    path: '/proyek',
    index: 2,
    code: '03',
    label: 'Produk R&D',
    pageTitle: 'Produk & Prototipe R&D | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Instrumen Pemantauan Lingkungan & Prototipe Sistem Tertanam',
  },
  {
    id: 'akademik',
    path: '/akademik',
    index: 3,
    code: '04',
    label: 'Akademik',
    pageTitle: 'Pendidikan, Publikasi & Lab | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Pendidikan, Jurnal Ilmiah & Organisasi Riset',
  },
  {
    id: 'keahlian',
    path: '/keahlian',
    index: 4,
    code: '05',
    label: 'Keahlian',
    pageTitle: 'Keahlian & Kontak | Firas Maulana Lasidi, S.T., M.T.',
    subtitle: 'Matriks Kompetensi Teknis & Kolaborasi',
  },
];

export function getPagePath(page: PageId): string {
  const match = ROUTES.find((r) => r.id === page);
  return match ? match.path : '/';
}

export function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const match = ROUTES.find((r) => r.id === cleaned);
  return match ? match.id : 'beranda';
}

export function parseLocationToPage(pathname: string, hash = ''): PageId {
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '').trim().toLowerCase();
  if (cleanPath) {
    const byPath = ROUTES.find((r) => r.id === cleanPath);
    if (byPath) return byPath.id;
  }
  if (hash) {
    return parseHashToPage(hash);
  }
  return 'beranda';
}
