import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsString({ message: 'username harus berupa teks' })
  @IsNotEmpty({ message: 'username tidak boleh kosong' })
  username: string;

  @IsString({ message: 'password harus berupa teks' })
  @IsNotEmpty({ message: 'password tidak boleh kosong' })
  password: string;
}
