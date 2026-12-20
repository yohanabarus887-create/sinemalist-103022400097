import { IsString, MaxLength, MinLength } from 'class-validator';

// Validasi input sebelum teks dikirim ke model AI.
export class IsiFilmDto {
  @IsString({ message: 'teks harus berupa teks' })
  @MinLength(5, { message: 'teks minimal 5 karakter' })
  @MaxLength(500, { message: 'teks maksimal 500 karakter' })
  teks: string;
}
