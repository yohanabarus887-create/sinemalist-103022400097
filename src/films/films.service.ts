import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmDto } from './dto/create-film.dto';
import { UpdateFilmDto } from './dto/update-film.dto';
import { Film } from './entities/film.entity';

@Injectable()
export class FilmsService {
  constructor(private readonly prisma: PrismaService) {}

  semua(ditonton?: string): Promise<Film[]> {
    const where =
      ditonton === 'true'
        ? { sudahDitonton: true }
        : ditonton === 'false'
          ? { sudahDitonton: false }
          : {};
    return this.prisma.film.findMany({
      where,
      orderBy: { dibuatPada: 'desc' },
    });
  }

  async satu(id: string): Promise<Film> {
    const film = await this.prisma.film.findUnique({ where: { id } });
    if (!film) {
      throw new NotFoundException(`Film dengan id ${id} tidak ditemukan`);
    }
    return film;
  }

  simpan(dto: CreateFilmDto): Promise<Film> {
    return this.prisma.film.create({
      data: { ...dto, sudahDitonton: dto.sudahDitonton ?? false },
    });
  }

  async ubah(id: string, dto: UpdateFilmDto): Promise<Film> {
    await this.satu(id);
    return this.prisma.film.update({ where: { id }, data: dto });
  }

  async hapus(id: string): Promise<Film> {
    await this.satu(id);
    return this.prisma.film.delete({ where: { id } });
  }
}
