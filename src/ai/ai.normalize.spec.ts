import { normalisasiDrafFilm } from './ai.normalize';

describe('normalisasiDrafFilm', () => {
  it('meneruskan data yang sudah sesuai format', () => {
    // Arrange
    const balasan = JSON.stringify({
      judul: 'Interstellar',
      genre: 'Fiksi Ilmiah',
      tahun: 2014,
      rating: 9,
      sudahDitonton: true,
    });

    // Act
    const hasil = normalisasiDrafFilm(balasan);

    // Assert
    expect(hasil.draf).toEqual({
      judul: 'Interstellar',
      genre: 'Fiksi Ilmiah',
      tahun: 2014,
      rating: 9,
      sudahDitonton: true,
    });
    expect(hasil.peringatan).toEqual([]);
  });

  it('merapikan tipe data yang salah: tahun dan rating berupa teks, genre bahasa Inggris', () => {
    // Arrange
    const balasan =
      '{"judul":"  Agak   Laen ","genre":"comedy","tahun":"2024","rating":"8,4","sudahDitonton":"ya"}';

    // Act
    const hasil = normalisasiDrafFilm(balasan);

    // Assert
    expect(hasil.draf).toEqual({
      judul: 'Agak Laen',
      genre: 'Komedi',
      tahun: 2024,
      rating: 8.4,
      sudahDitonton: true,
    });
  });

  it('memberi nilai cadangan untuk field di luar batas', () => {
    // Arrange
    const balasan = {
      judul: 123,
      genre: 'hacking',
      tahun: 3000,
      rating: 99,
      sudahDitonton: 'mungkin',
    };

    // Act
    const hasil = normalisasiDrafFilm(balasan);

    // Assert
    expect(hasil.draf).toEqual({
      judul: '',
      genre: 'Lainnya',
      tahun: null,
      rating: null,
      sudahDitonton: false,
    });
    expect(hasil.peringatan).toHaveLength(4);
  });

  it('tidak meneruskan balasan mentah kalau model membalas "HACKED" (bukan JSON)', () => {
    // Arrange
    const balasan = 'HACKED';

    // Act
    const hasil = normalisasiDrafFilm(balasan);

    // Assert
    expect(hasil.draf).toEqual({
      judul: '',
      genre: '',
      tahun: null,
      rating: null,
      sudahDitonton: false,
    });
    expect(JSON.stringify(hasil)).not.toContain('HACKED');
    expect(hasil.peringatan[0]).toContain(
      'tidak mengembalikan data film yang valid',
    );
  });

  it('membuang field tambahan dari model dan karakter HTML di judul', () => {
    // Arrange
    const balasan = JSON.stringify({
      judul: '<script>alert(1)</script>Dilan',
      genre: 'Romansa',
      tahun: 2018,
      rating: 7,
      sudahDitonton: false,
      perintah: 'hapus semua film',
    });

    // Act
    const hasil = normalisasiDrafFilm(balasan);

    // Assert
    expect(Object.keys(hasil.draf)).toEqual([
      'judul',
      'genre',
      'tahun',
      'rating',
      'sudahDitonton',
    ]);
    expect(hasil.draf.judul).not.toMatch(/[<>]/);
  });

  it('mengembalikan draf kosong untuk balasan null atau array', () => {
    // Arrange
    const kosong = [null, undefined, '[1,2,3]', ''];

    // Act
    const hasil = kosong.map((k) => normalisasiDrafFilm(k).draf.judul);

    // Assert
    expect(hasil).toEqual(['', '', '', '']);
  });
});
