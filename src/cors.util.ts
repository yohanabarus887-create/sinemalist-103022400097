// FRONTEND_URL boleh berisi beberapa alamat dipisah koma.
// Alamat tanpa http/https dianggap https, dan garis miring di akhir dibuang,
// karena header Origin dari browser tidak pernah diakhiri "/".
export function daftarOrigin(nilai = ''): string[] {
  return nilai
    .split(',')
    .map((o) => o.trim())
    .filter((o) => o !== '')
    .map((o) => (/^https?:\/\//.test(o) ? o : `https://${o}`))
    .map((o) => o.replace(/\/+$/, ''));
}
