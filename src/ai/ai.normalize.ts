import { GENRE, type Genre, SINONIM_GENRE } from './genre';

export interface DrafFilm {
  judul: string;
  genre: Genre | '';
  tahun: number | null;
  rating: number | null;
  sudahDitonton: boolean;
}

export interface HasilNormalisasi {
  draf: DrafFilm;
  peringatan: string[];
}

const DRAF_KOSONG: DrafFilm = {
  judul: '',
  genre: '',
  tahun: null,
  rating: null,
  sudahDitonton: false,
};

// Mengambil objek JSON dari balasan model. Kalau balasannya bukan JSON, hasilnya null.
function bacaJson(raw: unknown): Record<string, unknown> | null {
  if (raw !== null && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw !== 'string') return null;
  const awal = raw.indexOf('{');
  const akhir = raw.lastIndexOf('}');
  if (awal === -1 || akhir <= awal) return null;
  try {
    const hasil: unknown = JSON.parse(raw.slice(awal, akhir + 1));
    return hasil !== null && typeof hasil === 'object' && !Array.isArray(hasil)
      ? (hasil as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

// Karakter kontrol dan tanda < > diganti spasi supaya judul hanya berisi teks biasa.
function bersihkanTeks(teks: string): string {
  return Array.from(teks)
    .map((ch) => {
      const kode = ch.charCodeAt(0);
      return kode < 32 || kode === 127 || ch === '<' || ch === '>' ? ' ' : ch;
    })
    .join('');
}

export function normalisasiJudul(value: unknown): string {
  if (typeof value !== 'string') return '';
  return bersihkanTeks(value).replace(/\s+/g, ' ').trim().slice(0, 200);
}

export function normalisasiGenre(value: unknown): Genre | '' {
  if (typeof value !== 'string' || value.trim() === '') return '';
  const teks = value.trim().toLowerCase();
  const pas = GENRE.find((g) => g.toLowerCase() === teks);
  if (pas) return pas;
  return SINONIM_GENRE[teks] ?? 'Lainnya';
}

export function normalisasiTahun(value: unknown): number | null {
  const angka =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && /^\s*\d{4}\s*$/.test(value)
        ? Number(value)
        : NaN;
  return Number.isInteger(angka) && angka >= 1900 && angka <= 2030
    ? angka
    : null;
}

export function normalisasiRating(value: unknown): number | null {
  const angka =
    typeof value === 'number'
      ? value
      : typeof value === 'string' && /^\s*\d+([.,]\d+)?\s*$/.test(value)
        ? Number(value.replace(',', '.'))
        : NaN;
  if (!Number.isFinite(angka) || angka < 0 || angka > 10) return null;
  return Math.round(angka * 10) / 10;
}

export function normalisasiStatus(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string') return false;
  return ['true', 'ya', 'sudah', 'yes'].includes(value.trim().toLowerCase());
}

// Memvalidasi ulang setiap field balasan model. Field yang tidak sesuai format
// diganti nilai cadangan, dan balasan mentah model tidak pernah diteruskan ke frontend.
export function normalisasiDrafFilm(raw: unknown): HasilNormalisasi {
  const data = bacaJson(raw);
  if (!data) {
    return {
      draf: { ...DRAF_KOSONG },
      peringatan: [
        'AI tidak mengembalikan data film yang valid. Silakan isi form secara manual.',
      ],
    };
  }

  const draf: DrafFilm = {
    judul: normalisasiJudul(data.judul),
    genre: normalisasiGenre(data.genre),
    tahun: normalisasiTahun(data.tahun),
    rating: normalisasiRating(data.rating),
    sudahDitonton: normalisasiStatus(data.sudahDitonton),
  };

  const peringatan: string[] = [];
  if (draf.judul === '') peringatan.push('Judul tidak terbaca, isi sendiri.');
  if (draf.genre === '') peringatan.push('Genre tidak terbaca, pilih sendiri.');
  else if (draf.genre === 'Lainnya' && data.genre !== 'Lainnya') {
    peringatan.push('Genre tidak ada di daftar, jadi diisi "Lainnya".');
  }
  if (draf.tahun === null) peringatan.push('Tahun tidak terbaca, isi sendiri.');
  if (draf.rating === null)
    peringatan.push('Rating tidak terbaca, isi sendiri.');

  return { draf, peringatan };
}
