import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { FilmsService } from './films.service';

@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Get()
  tampilkanSemua(@Query('ditonton') ditonton?: string) {
    return this.filmsService.semua(ditonton);
  }

  @Get(':id')
  tampilkanSatu(@Param('id') id: string) {
    return this.filmsService.satu(id);
  }

  @Post()
  tambah(@Body() dto: CreateFilmDto) {
    return this.filmsService.simpan(dto);
  }

  @Patch(':id')
  ubah(@Param('id') id: string, @Body() dto: UpdateFilmDto) {
    return this.filmsService.ubah(id, dto);
  }

  @Delete(':id')
  hapus(@Param('id') id: string) {
    return this.filmsService.hapus(id);
  }
}
