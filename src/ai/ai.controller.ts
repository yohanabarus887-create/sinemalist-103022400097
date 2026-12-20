import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { AuthGuard } from '../auth/auth.guard';
import { AiService } from './ai.service';
import { IsiFilmDto } from './dto/isi-film.dto';

@Controller('ai')
@UseGuards(AuthGuard, ThrottlerGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  // Hasilnya hanya draf. Film baru tersimpan kalau pengguna menekan "Simpan film" (POST /films).
  @Post('isi-film')
  @HttpCode(200)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  isiFilm(@Body() dto: IsiFilmDto) {
    return this.aiService.isiFilm(dto.teks);
  }
}
