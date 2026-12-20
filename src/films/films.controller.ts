import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard, type AuthRequest } from '../auth/auth.guard';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { FilmsService } from './films.service';

@Controller('films')
@UseGuards(AuthGuard)
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Get()
  tampilkanSemua(
    @Req() req: AuthRequest,
    @Query('ditonton') ditonton?: string,
  ) {
    return this.filmsService.semua(req.user.sub, ditonton);
  }

  @Get(':id')
  tampilkanSatu(@Req() req: AuthRequest, @Param('id') id: string) {
    return this.filmsService.satu(req.user.sub, id);
  }

  @Post()
  tambah(@Req() req: AuthRequest, @Body() dto: CreateFilmDto) {
    return this.filmsService.simpan(req.user.sub, dto);
  }

  @Patch(':id')
  ubah(
    @Req() req: AuthRequest,
    @Param('id') id: string,
    @Body() dto: UpdateFilmDto,
  ) {
    return this.filmsService.ubah(req.user.sub, id, dto);
  }

  @Delete(':id')
  hapus(@Req() req: AuthRequest, @Param('id') id: string) {
    return this.filmsService.hapus(req.user.sub, id);
  }
}
