import { daftarOrigin } from './cors.util';

describe('daftarOrigin', () => {
  it('memisahkan beberapa alamat dan membuang garis miring di akhir', () => {
    // Arrange
    const nilai = 'http://localhost:5173, https://sinemalist.onrender.com/';

    // Act
    const hasil = daftarOrigin(nilai);

    // Assert
    expect(hasil).toEqual([
      'http://localhost:5173',
      'https://sinemalist.onrender.com',
    ]);
  });

  it('menambahkan https:// kalau alamat ditulis tanpa skema', () => {
    // Arrange
    const nilai = 'sinemalist.onrender.com';

    // Act
    const hasil = daftarOrigin(nilai);

    // Assert
    expect(hasil).toEqual(['https://sinemalist.onrender.com']);
  });

  it('mengembalikan daftar kosong kalau FRONTEND_URL tidak diisi', () => {
    // Arrange
    const nilai = undefined;

    // Act
    const hasil = daftarOrigin(nilai);

    // Assert
    expect(hasil).toEqual([]);
  });
});
