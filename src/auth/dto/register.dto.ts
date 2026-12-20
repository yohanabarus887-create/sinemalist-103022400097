import { IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString({ message: 'username harus berupa teks' })
  @MinLength(3, { message: 'username minimal 3 karakter' })
  @MaxLength(30, { message: 'username maksimal 30 karakter' })
  @Matches(/^[a-zA-Z0-9_.]+$/, {
    message: 'username hanya boleh berisi huruf, angka, titik, dan garis bawah',
  })
  username: string;

  @IsString({ message: 'password harus berupa teks' })
  @MinLength(6, { message: 'password minimal 6 karakter' })
  @MaxLength(100, { message: 'password maksimal 100 karakter' })
  password: string;
}
