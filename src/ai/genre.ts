export const GENRE = [
  'Aksi',
  'Animasi',
  'Dokumenter',
  'Drama',
  'Fiksi Ilmiah',
  'Horor',
  'Keluarga',
  'Komedi',
  'Petualangan',
  'Romansa',
  'Thriller',
  'Lainnya',
] as const;

export type Genre = (typeof GENRE)[number];

// Nama lain yang sering dipakai model (bahasa Inggris atau singkatan).
export const SINONIM_GENRE: Record<string, Genre> = {
  action: 'Aksi',
  laga: 'Aksi',
  animation: 'Animasi',
  anime: 'Animasi',
  kartun: 'Animasi',
  documentary: 'Dokumenter',
  dokumentasi: 'Dokumenter',
  'sci-fi': 'Fiksi Ilmiah',
  scifi: 'Fiksi Ilmiah',
  'science fiction': 'Fiksi Ilmiah',
  'fiksi sains': 'Fiksi Ilmiah',
  horror: 'Horor',
  family: 'Keluarga',
  comedy: 'Komedi',
  adventure: 'Petualangan',
  romance: 'Romansa',
  romantis: 'Romansa',
  romantic: 'Romansa',
  thriller: 'Thriller',
  'drama keluarga': 'Drama',
};
